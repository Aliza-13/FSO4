
const express = require('express')
const mongoose = require('mongoose')

const app = express()

const blogSchema = mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  url: String,
  likes: Number,
})

const Blog = mongoose.model('Blog', blogSchema)

const mongoUrl = 'mongodb://fullstack:test123@ac-81nbwu1-shard-00-00.du3weit.mongodb.net:27017,ac-81nbwu1-shard-00-01.du3weit.mongodb.net:27017,ac-81nbwu1-shard-00-02.du3weit.mongodb.net:27017/bloglist?ssl=true&replicaSet=atlas-47lzp8-shard-0&authSource=admin&appName=Cluster0'

app.use(express.json())

app.get('/api/blogs', (request, response) => {
  Blog.find({}).then((blogs) => {
    response.json(blogs)
  })
})


app.post('/api/blogs', (request, response) => {
  const blog = new Blog(request.body)

  blog.save()
    .then(result => {
      response.status(201).json(result)
    })
    .catch(error => {
      console.error(error)
      response.status(400).send({ error: error.message })
    })
})

mongoose.connect(mongoUrl, { family: 4 })
  .then(() => {
    console.log('connected to MongoDB')
  })
  .catch((error) => {
    console.log('error connecting to MongoDB:', error.message)
  })

mongoose.connection.on('connected', () => {
  console.log('MongoDB connected to:', mongoose.connection.name)
})

const PORT = 3003
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})