const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('../src/routes/authRoutes');
const User = require('../src/models/User');

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

// Mock DB Connection for tests
beforeAll(async () => {
    // In a real scenario, connect to a test DB
    // await mongoose.connect(process.env.MONGO_URI_TEST);
});

afterAll(async () => {
    // await mongoose.connection.close();
});

describe('Auth API', () => {
    it('should register a new user', async () => {
        // Mocking Mongoose findOne and save
        User.findOne = jest.fn().mockResolvedValue(null);
        User.prototype.save = jest.fn().mockResolvedValue({
            _id: '123',
            username: 'testuer',
            role: 'Cashier'
        });

        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser',
                password: 'password123',
                fullName: 'Test User'
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('token');
    });

    it('should login an existing user', async () => {
        const mockUser = {
            _id: '123',
            username: 'testuser',
            password: 'hashedpassword',
            comparePassword: jest.fn().mockResolvedValue(true)
        };
        User.findOne = jest.fn().mockResolvedValue(mockUser);

        const res = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'password123'
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
    });
});
