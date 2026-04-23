
const mongoose = require('mongoose')

process.on('exit', () => {
  mongoose.connection.close()
})