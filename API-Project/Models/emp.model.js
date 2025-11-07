const mongoose=require('mongoose')

const empSchema=new mongoose.Schema(
    {
        first_name:{
            type:String,
            require:true
        },
        last_name:{
            type:String,
            require:true
        },
        email:{
            type:String,
            require:true
        },
        address:{
            type:String,
            require:true
        },
        gender:{
            type:String,
            require:true,
            enum:['Male','Female']
        }
    }
)

const Employee=mongoose.model('Employee',empSchema)
module.exports=Employee
//The name of the model (singular form). Mongoose automatically creates a collection name by converting it to plural and lowercase — here it becomes employees.