const mongoose=require('mongoose');
//Define the MongoDB connection URL
const mongoURL= 'mongodb://localhost:27017/hotels';

//Set up MongoDB connection
mongoose.connect(mongoURL, { useNewUrlParser: true, useUnifiedTopology: true });


//Get the default connection
//Mongoose maintains a default connection object representing the MongoDB connection.
//mongoose is db object ko maintain karta hai jisse vo hmesha apne databse server ke sath connect ho paye.
//Isi db ka use krke hm node aur mongodb ke beech ke bridge ko establish krenge.
const db=mongoose.connection;

//define event listener for database connection
db.on('connected',()=>{
    console.log("connected to mongodb server");
});
db.on('error', (err) => {
    console.log('MongoDB connection error: ',err);
});
db.on('disconnected',()=>{
    console.log("Disconnected from MongoDB server");
})


//Export the database connection
module.exports=db;