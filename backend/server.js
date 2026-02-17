const express = require('express')
const USER = require('./Models/usermodel')
const FOODITEMS = require('./Models/foodmodel')
const ConnectDB = require('./database/dbconnect')

const CORS = require('cors')
const app = express()

app.use(express.json())
app.use(CORS()) // Middleware 

ConnectDB() // Connect to the database

app.get("/",function(request,response){
    response.send("Welcome to BCAQuickBite Backend server")
})

app.post("/api/user/login",function(request,response){
    console.log("Data from login form :",request.body)
    USER.findOne({email:request.body.email,password:request.body.password})
    .then(function(result){
        console.log("Data in Database:",result)
        if(result){
            response.status(200).send({message: "Login Successfull",data: result})
        }
        else{
            response.status(202).send({message: "Login failed"})
        }
    })
    .catch(function(err){
        console.log("Error in login:",err)
    })
})

app.post("/api/user/register",function(request,response){
    console.log("User registration API :",request.body)
    USER.insertOne(request.body)
    .then(function(res){
        console.log("User registration data inserted successfully:",res)
        response.send("User Data is inserted")
})
.catch(function(err){
    console.log("User registration data insertion failed:",err)
    })
})

app.post("/api/food/addFoodItem",function(request,response){
    console.log("Add food items from frontend:",request.body)
    FOODITEMS.insertOne(request.body)
    .then(function(result){
        console.log("Food items data inserted from frontend:",result)
        response.status(200).json({message: "Inserted data successfully"})
})
.catch(function(error){
    console.log("Food items data insertion failed:",error)
    response.send('Got some error while adding the food items')
    })
})

app.get("/api/food",function(request,response){
    FOODITEMS.find()
    .then(function(result){
        response.status(200).json(result)
    })
    .catch(function(error){
        console.log("Error in fetching food items data:",error)
        response.json({message:"Got some error while fetching the food items data"})
    })
})

app.delete("/api/food/deleteFoodItem/:id",function(request,response){
    console.log("Delete API called is working:",request.params)
   
    FOODITEMS.deleteOne({_id:request.params.id})
    .then(function(result){
        console.log("deleted  api result:",result)
        response.status(200).json({message:"deleted data successfully"})
        
    })
    .catch(function(error){
        console.log("Error in delete API:",error)
        response.send("Got some error while deleting the food item")
    })
})

app.get('/api/food', function (request, response) {
    console.log('Queries from frotend: ', request.query)
    let { filterQuery, searchQuery } = request.query

    if (filterQuery === 'all' && searchQuery === "") {
        FOODITEMS.find()
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })
    }
    else if (filterQuery === 'all' && searchQuery !== '') {
        FOODITEMS.find({ name: { $regex: searchQuery, $options: "i" } })
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })

    }
    else {
        FOODITEMS.find({ name: { $regex: searchQuery, $options: "i" }, category: { $regex: filterQuery, $options: "i" } })
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })


    }

})

const PORT =4000
app.listen(PORT,function(error){
    console.log(`Server is running on http://localhost:${PORT}`)
})