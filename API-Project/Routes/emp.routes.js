const express=require('express')
const Employee = require('../Models/emp.model')
const router=express.Router()

//Get All Employee Data
router.get('/',async(req,res)=>{
    try{
    const emp=await Employee.find()
    res.json(emp)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})
//get single data
router.get('/:id',async(req,res)=>{
    try{
   const emp=await Employee.findById(req.params.id)
   if(!emp)
    return res.status(404).json({message:'Employee Not Found!!!'})
   res.json(emp)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})

//Add New employee data
router.post('/',async(req,res)=>{
    try{
           const emp=await Employee.create(req.body)
           res.status(201).json(emp)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})
//Update employee data
router.put('/:id',async(req,res)=>{
    try{
      const emp=await Employee.findByIdAndUpdate(req.params.id,req.body,{new:true})
      if(!emp)
    return res.status(404).json({message:'Employee Not Found!!!'})
     res.json(emp)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})
//delete employee data
router.delete('/:id',async(req,res)=>{
    try{
     const emp=await Employee.findOneAndDelete(req.params.id)
     if(!emp)
    return res.status(404).json({message:'Employee Not Found!!!'})
     res.json('Employee Deleted')
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})
module.exports=router