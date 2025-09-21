const mongoose = require("mongoose")
const { type } = require('os')
const { title } = require('process')

const Schema = mongoose.Schema;
const objectId = mongoose.ObjectId

const User = new Schema({
    name : String,
    email : {type: String, unique: true},
    passowrd : String
})

const Todo = new Schema({
    userId : objectId,
    title : String,
    done : Boolean
})


const UserModel = mongoose.model('users',User)
const TodoModel = mongoose.model('todo',Todo)

module.exports = {
    UserModel,
    TodoModel
}