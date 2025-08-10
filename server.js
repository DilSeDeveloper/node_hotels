const express= require('express'); //express ko use karne ke liye use apne system me require krna pdega
const app=express(); //express ko ham app me store kr lete hai.
const db= require('./db');
const passport=require('./auth');

const bodyParser=require('body-parser');
app.use(bodyParser.json()); //sare object ko req.body me store krta hai.


const Person =require('./models/Person');
const menu= require('./models/menu');

//Middleware function 
const logRequest=(req,res,next)=>{
    console.log(`${new Date().toLocaleString()} Request made to: ${req.originalUrl}`);
    next();
}
app.use(logRequest);


app.use(passport.initialize());
const localAuthMiddleware= passport.authenticate('local',{session:false});

app.get('/',function(req,res){
    res.send('Welcome to our Hotel :) ');
}) //menu card


//Import the router files
const personRoutes = require('./routes/personRoutes');
app.use('/person',localAuthMiddleware,personRoutes); //use all the routes defined in personRoutes 

const menuRoutes= require('./routes/menuRoutes');
app.use('/menu',menuRoutes); //use all the routes defined in menuRoutes



app.listen(3000); //3000 is the port number. This is the port where our server will listen for incoming requests.