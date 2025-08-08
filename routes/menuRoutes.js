const express=require('express');
const router= express.Router();
const menu= require('./../models/menu');

//Post method to add menu item
router.post('/',async (req,res)=>{
    try{
        const data= req.body;
        const newMenu= new menu(data);
        const response=await newMenu.save();
        console.log('data saved');
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
})

//get method to get menu item
router.get('/',async (req,res)=>{
    try{
        const data= await menu.find();
        console.log('data fetched');
        res.status(200).json(data);
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server error'});
    }
})

router.get('/:tasteType', async (req, res) => {
    try {
        const tasteType = req.params.tasteType;
        
        if (tasteType === 'Sweet' || tasteType === 'Sour' || tasteType === 'Spicy') {
            const response = await menu.find({ taste: tasteType });
            console.log("response fetched");
            res.status(200).json(response);
        } else {
            res.status(400).json({ error: 'Invalid taste type' });  // Changed to 400 for bad request
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

//Update 
router.put('/:id',async(req,res)=>{
    try{
        const menuId=req.params.id; //Extract the id from the URL parameter
        const updatedMenuData=req.body;

        const response= await menu.findByIdAndUpdate(menuId, updatedMenuData,{
            new:true, //return the updated document
            runValidatory:true, //run mongoose validation
        })
        if(!response){ //agar us id se koi person present na ho
            return res.status(404).json({error: 'Menu not found'});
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
        const menuId= req.params.id;
        const response= await menu.findByIdAndDelete(menuId);
        if(!response){ //agar us id se koi person present na ho
            return res.status(404).json({error: 'Person not found'});
        }
        console.log('data delete');
        res.status(200).json({message: 'menu deleted successfully'});

    }catch(err){
        console.log(err);
        res.status(500).json({error:'internal server error'});
    }
})

module.exports=router;