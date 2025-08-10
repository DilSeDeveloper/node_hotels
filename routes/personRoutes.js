const express=require('express');
const router= express.Router();
const Person =require('./../models/Person');
const {jwtAuthMiddleware, generateToken}=require('./../jwt');

//POST route to add a person
router.post('/signup',async (req,res)=>{
    try{
        const data=req.body
        const newPerson=new Person(data);
        const response= await newPerson.save();
        console.log('data saved');

        const token=generateToken(response.username);
        res.status(200).json({response: response, token:token});

    }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal Server Error'});
    }
});

//Login Route
router.post('/login',async (req,res)=>{
    try{
        const {username,password}=req.body;
        //find the user by username
        const person=await Person.findOne({username:username});
        //if user does not exist
        if(!user|| !(await user.comparePassword(password))){ //either user does not exist or password is incorrect
            return res.status(401).json({error: 'Invalid username or password'});
        }

        //generate tokens
        const payload={
            id:user.id,
            username:user.username
        }
        const token=generateToken(payload);
        //return token as response
        res.json(token);
    }catch(err){
        console.log(err);
        res.status(500).json({error:'internal server error'});
    }
})


//profile routes 
router.get('/profile',jwtAuthMiddleware,async (req,res)=>{
    try{
        const userData= req.user;
        console.log(userData);
        const userId=userData.id;
        const user= await Person.findById(userId);

    }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal Server Error'});
    }
})


//GET METHOD TO GET THE PERSON DATA
router.get('/', async (req, res) => {
    try {
        const data = await Person.find();
        console.log('data fetched');
        res.status(200).json(data);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' });
    }
});


router.get('/:workType',async(req,res)=>{
    try{
        const workType= req.params.workType;
        if(workType=='chef'|| workType=='waiter'|| workType=='manager'){
            const response= await Person.find({work:workType});
            console.log("response fetched");
            res.status(200).json(response);
        }else{
            res.status(500).json({error:'Invalid work type'});
    }

    }catch(err){
        console.log(err);
        res.status(500).json({error:'internal server error'});
    }
});


//Update 
router.put('/:id',async(req,res)=>{
    try{
        const personId=req.params.id; //Extract the id from the URL parameter
        const updatedPersonData=req.body;

        const response= await Person.findByIdAndUpdate(personId, updatedPersonData,{
            new:true, //return the updated document
            runValidatory:true, //run mongoose validation
        })
        if(!response){ //agar us id se koi person present na ho
            return res.status(404).json({error: 'Person not found'});
        }


        console.log('data updated');
        res.status(200).json(response);

    }catch(err){
        console.log(err);
        res.status(500).json({error:'internal server error'});

    }
})


//Delete 
router.delete('/:id',async (req,res)=>{
    try{
        const personId= req.params.id;
        const response= await Person.findByIdAndDelete(personId);
        if(!response){ //agar us id se koi person present na ho
            return res.status(404).json({error: 'Person not found'});
        }
        console.log('data delete');
        res.status(200).json({message: 'person deleted successfully'});

    }catch(err){
        console.log(err);
        res.status(500).json({error:'internal server error'});
    }
})

//export the router
module.exports=router;