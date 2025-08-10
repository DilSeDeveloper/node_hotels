const mongoose=require('mongoose');
const bcrypt = require('bcrypt');


//define the schema
const personSchema= mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number
    },
    work:{
        type:String,
        enum:['Chef','Waiter','Manager'],
        required:true
    },
    mobile:{
        type:String,
        required:true
    },
    email:{
        type: String,
        required:true,
        unique:true
    },
    address:{
        type:String
    },
    salary:{
        type:Number,
        required:true
    },
    username:{
        type:String,
        required:true
    },
    password:{
        required:true,
        type:String
    }
});
 personSchema.pre('save',async function(next){
    const person=this;
    if(!person.isModified('password')) return next();
    try{
        //hashed password generation
        const salt=await bcrypt.genSalt(10);

        //hash password
        const hashedPassword=await bcrypt.hash(person.password,salt);
        person.password= hashedPassword;

    }catch(err){
        return next(err);

    }
    next();
 })
 personSchema.methods.comparePassword=async function(candidatePassword){
    try{
        //Use bcrypt to compare the provided password with the hashed password
        const isMatch= await bcrypt.compare(candidatePassword,this.password);
        return isMatch;
          }
    catch(err){
        throw err;
    }
 }

 //the compare function automatically extracts the salt from the hashed password and uses it to hash the entered password. it then compares the resulting hash with the stored hash. if they match, it indicates that th enetered password is correct



//create the person model
// const Person= mongoose.model('Person,personSchema');
module.exports = mongoose.model('Person', personSchema);