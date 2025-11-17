const mongoose = require('mongoose')
const dotenv = require("dotenv");;
// 'mongodb://localhost:27017/bookstore'
dotenv.config();
 process.env.MONGO_URI
 mongoose.connect(process.env.MONGO_URI)
//mongoose.connect('mongodb://localhost:27017/bookstore') 