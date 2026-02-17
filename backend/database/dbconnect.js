const mongoose = require('mongoose')

const mongoURL ='mongodb://localhost:27017/BCAQuickBite'

function ConnectDB(){
    mongoose.connect(mongoURL)
.then(function(){
    console.log("Database connected successfully")
})
.catch(function(error){
    console.log("Database connection failed",error)
})
}

module.exports = ConnectDB