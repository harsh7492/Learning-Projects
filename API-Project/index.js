const express=require('express')
const app=new express()
const mongoose=require('mongoose')
const empRoutes=require('./Routes/emp.routes')
const emp=require('./Models/emp.model')
//connecting to DB
mongoose.connect('mongodb://127.0.0.1:27017/Api')
.then(()=>{console.log('Connected to DB')},(Err)=>{console.log(`Error${Err}`)})

//MiddleWare
app.use(express.urlencoded({extended:false}))
app.use(express.json())

//Routing
app.use('/api/emp',empRoutes)

//connecting to server
PORT=process.env.PORT||3000
app.listen(PORT,()=>{
    console.log('Server Connected '+PORT)
})