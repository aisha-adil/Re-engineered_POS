const request = require('supertest');
const express = require('express');
const posRoutes = require('../src/routes/posRoutes');
const Product = require('../src/models/Product');

const app = express();
app.use(express.json());
app.use('/api/pos', posRoutes);

describe('POS API', () => {
    it('should fetch all products', async () => {
        const mockProducts = [
            { name: 'Apple', price: 1.0, stockQuantity: 100 }
        ];
        Product.find = jest.fn().mockResolvedValue(mockProducts);

        const res = await request(app).get('/api/pos/products');

        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
        expect(res.body[0].name).toEqual('Apple');
    });

    it('should process a sale successfully', async () => {
        const mockProduct = {
            _id: 'prod1',
            name: 'Apple',
            stockQuantity: 10,
            save: jest.fn().mockResolvedValue(true)
        };
        Product.findById = jest.fn().mockResolvedValue(mockProduct);

        const res = await request(app)
            .post('/api/pos/checkout')
            .send({
                cartItems: [{ productId: 'prod1', quantity: 2 }]
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body.message).toContain('successfully');
        expect(mockProduct.stockQuantity).toEqual(8); // 10 - 2
    });

    it('should fail if insufficient stock', async () => {
        const mockProduct = {
            _id: 'prod1',
            name: 'Apple',
            stockQuantity: 1, // Only 1 left
        };
        Product.findById = jest.fn().mockResolvedValue(mockProduct);

        const res = await request(app)
            .post('/api/pos/checkout')
            .send({
                cartItems: [{ productId: 'prod1', quantity: 5 }]
            });

        expect(res.statusCode).toEqual(400);
    });
});
