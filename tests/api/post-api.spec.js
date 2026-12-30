import { test, expect } from '@playwright/test'
import { testData } from '../../Utils/test-data';



test.describe('Posts API Testing', () => {

    test('TC01 - GET all posts', async ({ request }) => {
        const response = await request.get(`${testData.apibaseURL}/posts`);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(Array.isArray(body)).toBeTruthy();
        expect(body.length).toBeGreaterThan(0);
    });

    test('TC02 - GET single post', async ({ request }) => {
        const response = await request.get(`${testData.apibaseURL}/posts/1`);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.id).toBe(1);
        expect(body).toHaveProperty('title');
        expect(body).toHaveProperty('body');
    });

    test('TC03 - POST create a post', async ({ request }) => {
        const payload = {
            title: 'Playwright API Testing',
            body: 'Learning API automation',
            userId: 1
        };

        const response = await request.post(`${testData.apibaseURL}/posts`, {data: payload});

        expect(response.status()).toBe(201);

        const body = await response.json();

        expect(body.title).toBe(payload.title);
        expect(body.body).toBe(payload.body);
        expect(body.userId).toBe(payload.userId);
        expect(body).toHaveProperty('id');
    });

    test('TC04 - PUT update a post', async ({ request }) => {
        const payload = {
            id: 1,
            title: 'Updated Title',
            body: 'Updated content',
            userId: 1
        };

        const response = await request.put(`${testData.apibaseURL}/posts/1`, {
            data: payload
        });

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.title).toBe(payload.title);
        expect(body.body).toBe(payload.body);
    });

    test('TC05 - PATCH update post title', async ({ request }) => {
        const response = await request.patch(`${testData.apibaseURL}/posts/1`, {
            data: {
                title: 'Partially Updated Title'
            }
        });

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.title).toBe('Partially Updated Title');
    });

    test('TC06 - DELETE a post', async ({ request }) => {
        const response = await request.delete(`${testData.apibaseURL}/posts/1`);

        expect(response.status()).toBe(200);
    });

    test('TC07 - GET invalid post', async ({ request }) => {
        const response = await request.get(`${testData.apibaseURL}/posts/99999`);

        expect(response.status()).toBe(404);
    });

});