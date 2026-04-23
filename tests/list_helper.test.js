//lisätään testidataa
const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper.js')


describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '1',
      title: 'Test blog',
      author: 'Tester',
      url: 'url',
      likes: 5,
    }
  ]

  const listWithManyBlogs = [
    {_id: '1', title: 'Blog 1', author: 'A', url: 'url', likes: 5},
    {_id: '2', title: 'Blog 2', author: 'B', url: 'url', likes: 10},
    {_id: '3', title: 'Blog 3', author: 'C', url: 'url', likes: 7}
  ]

  test('of empty list is zero', () => {
    const result = listHelper.totalLikes([])
    assert.strictEqual(result, 0)
  })

  test('when list has only one blog equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })

  test('of a bigger list is calculated right', () => {
    const result = listHelper.totalLikes(listWithManyBlogs)
    assert.strictEqual(result, 22)
  })
})


test('dummy returns one', () => {
  const blogs = []

  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})