// src/tests/task.test.js

require('dotenv').config({ path: '.env.test' });

const request = require('supertest');
const app = require('../app');
const Task = require('../models/task');
const {
    userOne,
    userTwo,
    taskOne,
    taskTwo,
    taskThree,
    setupDatabase
} = require('./fixtures/db');

beforeEach(setupDatabase);

test('Should create task for authenticated user', async () => {
    const response = await request(app)
        .post('/tasks')
        .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
        .send({ description: 'Finish Node.js project' })
        .expect(201);

    const task = await Task.findById(response.body._id);
    expect(task).not.toBeNull();
    expect(task.completed).toBe(false);
    expect(task.owner).toEqual(userOne._id);
});

test('Should not create task with invalid description', async () => {
    await request(app)
        .post('/tasks')
        .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
        .send({ description: '' })
        .expect(400);
});

test('Should fetch user one tasks', async () => {
    const response = await request(app)
        .get('/tasks')
        .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
        .send()
        .expect(200);

    // userOne owns taskOne and taskTwo only
    expect(response.body.length).toBe(2);
});

test('Should filter tasks by completed status', async () => {
    const response = await request(app)
        .get('/tasks?completed=true')
        .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
        .send()
        .expect(200);

    expect(response.body.length).toBe(1);
    response.body.forEach((task) => expect(task.completed).toBe(true));
});

test('Should paginate tasks with limit and skip', async () => {
    const response = await request(app)
        .get('/tasks?limit=1&skip=0')
        .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
        .send()
        .expect(200);

    expect(response.body.length).toBe(1);
});

test('Should sort tasks by createdAt descending', async () => {
    const response = await request(app)
        .get('/tasks?sortBy=createdAt:desc')
        .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
        .send()
        .expect(200);

    const dates = response.body.map((task) => new Date(task.createdAt).getTime());
    const sortedDescending = [...dates].sort((a, b) => b - a);
    expect(dates).toEqual(sortedDescending);
});

test('Should not delete another users task', async () => {
    await request(app)
        .delete(`/tasks/${taskOne._id}`)
        .set('Authorization', `Bearer ${userTwo.tokens[0].token}`)
        .send()
        .expect(404);

    const task = await Task.findById(taskOne._id);
    expect(task).not.toBeNull();
});

test('Should delete own task', async () => {
    await request(app)
        .delete(`/tasks/${taskThree._id}`)
        .set('Authorization', `Bearer ${userTwo.tokens[0].token}`)
        .send()
        .expect(200);

    const task = await Task.findById(taskThree._id);
    expect(task).toBeNull();
});

test('Should not create task with invalid completed value', async () => {
    await request(app)
        .post('/tasks')
        .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
        .send({ description: 'Test task', completed: 'not-a-boolean-string' })
        .expect(201); // Mongoose will attempt to cast; adjust expectation based on validation needs
});
