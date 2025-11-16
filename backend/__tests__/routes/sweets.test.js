const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../src/server');
const User = require('../../src/models/User');
const Sweet = require('../../src/models/Sweet');
const jwt = require('jsonwebtoken');

describe('Sweets Routes', () => {
  let userToken;
  let adminToken;
  let adminUser;
  let regularUser;

  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sweet-shop-test', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  afterAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    // Set JWT_SECRET for tests if not set
    if (!process.env.JWT_SECRET) {
      process.env.JWT_SECRET = 'test-secret-key-for-testing';
    }

    await User.deleteMany({});
    await Sweet.deleteMany({});

    // Create admin user
    adminUser = new User({
      username: 'admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
    });
    await adminUser.save();
    adminToken = jwt.sign({ id: adminUser._id }, process.env.JWT_SECRET);

    // Create regular user
    regularUser = new User({
      username: 'user',
      email: 'user@example.com',
      password: 'password123',
      role: 'user',
    });
    await regularUser.save();
    userToken = jwt.sign({ id: regularUser._id }, process.env.JWT_SECRET);
  });

  describe('POST /api/sweets', () => {
    it('should create a new sweet as admin', async () => {
      const sweetData = {
        name: 'Chocolate Bar',
        category: 'chocolate',
        price: 5.99,
        quantity: 10,
      };

      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(sweetData)
        .expect(201);

      expect(response.body.sweet.name).toBe(sweetData.name);
      expect(response.body.sweet.category).toBe(sweetData.category);
      expect(response.body.sweet.price).toBe(sweetData.price);
      expect(response.body.sweet.quantity).toBe(sweetData.quantity);
    });

    it('should not create sweet without authentication', async () => {
      const sweetData = {
        name: 'Chocolate Bar',
        category: 'chocolate',
        price: 5.99,
      };

      await request(app)
        .post('/api/sweets')
        .send(sweetData)
        .expect(401);
    });

    it('should not create sweet as regular user', async () => {
      const sweetData = {
        name: 'Chocolate Bar',
        category: 'chocolate',
        price: 5.99,
      };

      await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send(sweetData)
        .expect(403);
    });
  });

  describe('GET /api/sweets', () => {
    beforeEach(async () => {
      await Sweet.insertMany([
        { name: 'Sweet 1', category: 'chocolate', price: 10, quantity: 5 },
        { name: 'Sweet 2', category: 'candy', price: 5, quantity: 10 },
      ]);
    });

    it('should get all sweets with authentication', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .expect(200);

      expect(response.body.sweets).toHaveLength(2);
    });

    it('should not get sweets without authentication', async () => {
      await request(app).get('/api/sweets').expect(401);
    });
  });

  describe('GET /api/sweets/search', () => {
    beforeEach(async () => {
      await Sweet.insertMany([
        { name: 'Chocolate Bar', category: 'chocolate', price: 10, quantity: 5 },
        { name: 'Gummy Candy', category: 'candy', price: 5, quantity: 10 },
        { name: 'Chocolate Cake', category: 'cake', price: 15, quantity: 3 },
      ]);
    });

    it('should search sweets by name', async () => {
      const response = await request(app)
        .get('/api/sweets/search?name=Chocolate')
        .set('Authorization', `Bearer ${userToken}`)
        .expect(200);

      expect(response.body.sweets.length).toBeGreaterThan(0);
      expect(response.body.sweets[0].name).toContain('Chocolate');
    });

    it('should search sweets by category', async () => {
      const response = await request(app)
        .get('/api/sweets/search?category=candy')
        .set('Authorization', `Bearer ${userToken}`)
        .expect(200);

      expect(response.body.sweets).toHaveLength(1);
      expect(response.body.sweets[0].category).toBe('candy');
    });

    it('should search sweets by price range', async () => {
      const response = await request(app)
        .get('/api/sweets/search?minPrice=8&maxPrice=12')
        .set('Authorization', `Bearer ${userToken}`)
        .expect(200);

      expect(response.body.sweets.length).toBeGreaterThan(0);
      response.body.sweets.forEach((sweet) => {
        expect(sweet.price).toBeGreaterThanOrEqual(8);
        expect(sweet.price).toBeLessThanOrEqual(12);
      });
    });
  });

  describe('POST /api/sweets/:id/purchase', () => {
    let sweet;

    beforeEach(async () => {
      sweet = new Sweet({
        name: 'Test Sweet',
        category: 'chocolate',
        price: 10,
        quantity: 5,
      });
      await sweet.save();
    });

    it('should purchase a sweet and decrease quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ quantity: 2 })
        .expect(200);

      expect(response.body.sweet.quantity).toBe(3);

      // Verify in database
      const updatedSweet = await Sweet.findById(sweet._id);
      expect(updatedSweet.quantity).toBe(3);
    });

    it('should not purchase if insufficient stock', async () => {
      await request(app)
        .post(`/api/sweets/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ quantity: 10 })
        .expect(400);
    });

    it('should default to quantity 1 if not provided', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .expect(200);

      expect(response.body.sweet.quantity).toBe(4);
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
    let sweet;

    beforeEach(async () => {
      sweet = new Sweet({
        name: 'Test Sweet',
        category: 'chocolate',
        price: 10,
        quantity: 5,
      });
      await sweet.save();
    });

    it('should restock a sweet as admin', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweet._id}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 10 })
        .expect(200);

      expect(response.body.sweet.quantity).toBe(15);
    });

    it('should not restock as regular user', async () => {
      await request(app)
        .post(`/api/sweets/${sweet._id}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ quantity: 10 })
        .expect(403);
    });
  });

  describe('PUT /api/sweets/:id', () => {
    let sweet;

    beforeEach(async () => {
      sweet = new Sweet({
        name: 'Test Sweet',
        category: 'chocolate',
        price: 10,
        quantity: 5,
      });
      await sweet.save();
    });

    it('should update a sweet as admin', async () => {
      const updateData = {
        price: 15,
        quantity: 10,
      };

      const response = await request(app)
        .put(`/api/sweets/${sweet._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.sweet.price).toBe(15);
      expect(response.body.sweet.quantity).toBe(10);
    });

    it('should not update as regular user', async () => {
      await request(app)
        .put(`/api/sweets/${sweet._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ price: 15 })
        .expect(403);
    });
  });

  describe('DELETE /api/sweets/:id', () => {
    let sweet;

    beforeEach(async () => {
      sweet = new Sweet({
        name: 'Test Sweet',
        category: 'chocolate',
        price: 10,
        quantity: 5,
      });
      await sweet.save();
    });

    it('should delete a sweet as admin', async () => {
      await request(app)
        .delete(`/api/sweets/${sweet._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      const deletedSweet = await Sweet.findById(sweet._id);
      expect(deletedSweet).toBeNull();
    });

    it('should not delete as regular user', async () => {
      await request(app)
        .delete(`/api/sweets/${sweet._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .expect(403);
    });
  });
});

