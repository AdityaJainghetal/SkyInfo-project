const mongoose = require('mongoose')

const dbConnect = () => {
    try{
        mongoose.connect("mongodb://127.0.0.1:27017/Skyinfo")
        console.log('database connected')
    }catch(err){
        console.log(err)
    }
} 


module.exports = dbConnect
