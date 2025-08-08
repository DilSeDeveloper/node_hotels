const express=require('express');
const router= express.Router();
const Person =require('./../models/Person');

//POST route to add a person
router.post('/',async (req,res)=>{
    try{
        const data=req.body
        const newPerson=new Person(data);
        const response= await newPerson.save();
        console.log('data saved');
        res.status(200).json(response);

    }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal Server Error'});
    }
});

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