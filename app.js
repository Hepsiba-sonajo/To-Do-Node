
const express = require("express");
const mongoose = require('mongoose');
var path = require('path');
var createError = require('http-errors');
const cors = require('cors');



const {config} = require("./src/helper/config");
const logger = require("./src/helper/logger");
let {userAuthRouter,userNoAuthRouter} = require("./src/auth/userRoute");
let {taskRouter} = require("./src/task/taskRoute");



var app = express();
app.use(cors({ origin: '*',
  methods: ['GET','POST','DELETE','UPDATE','PUT','PATCH','HEAD','OPTIONS']}));


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

//app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));




app.use('/v1/user', userNoAuthRouter);
app.use('/v1/authUser', userAuthRouter);
app.use('/v1/task', taskRouter);



// Your MongoDB connection string
const url = "mongodb://localhost:27017/fruitsDB";

mongoose
.connect(url, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => 
    console.log('Connected to MongoDB'))
.catch((error) => 
    console.error('Connection error', error));




app.get("/", (req,res) => {
 res.send("Hello Fruit Website");
})


app.listen(config.PORT, ()=>{
    console.log(`server started at ${config.PORT}`)
});

