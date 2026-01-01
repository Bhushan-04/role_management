const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('../routes/authRoutes');
const User = require('../models/User');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

// Mock Mongoose for isolation (Optional, but here we might rely on the real DB if connected, 
// or mock it. For this assessment, creating a mock DB connection or ignoring DB if we can't mock 
// is cleaner. But let's write tests that WOULD work with a DB).

// Ideally we use mongodb-memory-server but I will assume a test DB or standard mocking.
// To keep it simple without installing too many heavy things, I'll mock the User model.
jest.mock('../models/User'); // Mock the User model

describe('Auth Endpoints', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should fail signup with missing fields', async () => {
        const res = await request(app)
            .post('/api/auth/signup')
            .send({ email: 'test@example.com' });
        expect(res.statusCode).toEqual(400);
        expect(res.body.message).toBe('Please provide all required fields');
    });

    it('should fail signup with invalid email', async () => {
        const res = await request(app)
            .post('/api/auth/signup')
            .send({ fullName: 'Test', email: 'invalid-email', password: 'password123' });
        expect(res.statusCode).toEqual(400);
        expect(res.body.message).toBe('Invalid email format');
    });

    it('should fail signup with short password', async () => {
        const res = await request(app)
            .post('/api/auth/signup')
            .send({ fullName: 'Test', email: 'test@example.com', password: '123' });
        expect(res.statusCode).toEqual(400);
        expect(res.body.message).toBe('Password must be at least 6 characters long');
    });

    // Mock User.findOne for login tests
    it('should fail login with non-existent user', async () => {
        User.findOne.mockResolvedValue(null); // Mock user not found
        const res = await request(app)
            .post('/api/auth/login')
            .send({ email: 'wrong@example.com', password: 'password' });
        expect(res.statusCode).toEqual(401);
        expect(res.body.message).toBe('Invalid email or password');
    });

    it('should fail login with missing credentials', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({ email: '', password: '' });
        expect(res.statusCode).toEqual(400);
        expect(res.body.message).toBe('Please provide email and password');
    });
});
