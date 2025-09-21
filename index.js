const express = require('express')
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')

const {UserModel, TodoModel} = require('./db')
const {auth, JWT_SECRET} = require('./auth')

mongoose.connect('mongodb+srv://sanjeevkumar25204_db_user:s58nOmIlON8heh7R@cluster0.qu6y1ow.mongodb.net/');
const app = express();
app.use(express.json());


app.post('/signup',async function(req,res){
    const email = req.body.email;
    const passowrd = req.body.passowrd;
    const name = req.body.name;

    await UserModel.create({
        email : email,
        passowrd : passowrd,
        name : name
    });

    res.json({
        message : "You are signed up"
    })
});


app.post('/signin',function(req,res){
    const email = req.body.email;
    const passowrd = req.body.passowrd;
    
    const response = await.UserModel.findOne({
        email : email,
        passowrd : passowrd
    })
    if (response){
        const token = jwt.sign({
            id: response._id.toString()
        },JWT_SECRET);
        res.json({
            token
        })
    }
    else{
        res.status(403).json({
            message : "Incorrect cred"
        })
    }

})

app.post('/todo',auth, async function(req,res){
    const userId = req.userId;
    const title = req.body.title;
    const done = req.body.done;

    await TodoModel.create({
        userId,
        title,
        done
    });
    res.json({
        message : "Todo Create"
    })
})

app.get('/todos',auth, async function(req,res){
    const userId = req.userId;
    const todos = await TodoModel.find({
        userId
    })
    res.json({
        todos
    })

})

app.listen(3000)