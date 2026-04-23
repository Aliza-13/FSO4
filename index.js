
require('dotenv').config()
const app = require('./app')
const mongoose = require('mongoose')

const mongoUrl =
  process.env.NODE_ENV === 'test'
    ? process.env.MONGODB_URI_TEST
    : process.env.MONGODB_URI

console.log('ENV:', process.env.NODE_ENV)
console.log('URI:', mongoUrl)

mongoose.connect(mongoUrl)

const PORT = 3003
app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`)
})