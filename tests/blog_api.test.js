
const test = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')

const app = require('../app')
const Blog = require('../models/blog')
const helper = require('./test_helper')

const api = supertest(app)

process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION:', err)
})

process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION:', err)
})

test.beforeEach(async () => {
    await Blog.deleteMany({})

    await  new Blog({
        title: 'First Blog',
        author: 'Test Author',
        url: 'http://example.com',
        likes: 5
    }).save()

    await new Blog({
        title: 'Second blog',
        author: 'Another Author',
        url: 'http://example.com',
        likes: 10
    }).save()
})


test('blogs are returned as json', async () => {
    await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)
})
test('blogs have property id', async () => {
    const response = await api.get('/api/blogs')


    response.body.forEach(blog => {
        assert(blog.id)
        assert.strictEqual(blog._id, undefined)
    })
})

test('a valid blog can be added', async() => {
    const newBlog = {
        title: 'Async/Await rocks',
        author: 'Test Author',
        url: 'http://example.com',
        likes: 5
    }

    await api.post('/api/blogs')
        .send(newBlog)
        .expect(201)

    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, 3) //alkuperäiset + uusi
})

test('a blog can be deleted' ,async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToDelete = blogsAtStart[0]

    await api.delete(`/api/blogs/${blogToDelete.id}`).expect(204)

    const blogsAtEnd = await helper.blogsInDb()

    assert.strictEqual(blogsAtEnd.length, blogsAtStart.length - 1)
})

test.after(() => {
  mongoose.connection.close()
})