//import
const express =require('express')
require("./connection")
const StuModel=require("./model/student")
var cors = require('cors')


//intialize
const app = express()

//mid
app.use(express.json())
app.use(cors())


//api
app.get('/', (req, res) => {
  res.send('Hello World')
})
//add api
app.post("/add",(req,res)=>{
    StuModel(req.body).save()
    res.send("data added")
})

//view api
app.get("/view",async(req,res)=>{
    var data=await StuModel.find()
    res.send(data)

})
//delete api
app.delete("/remove/:id",async(req,res)=>{
    await StuModel.findByIdAndDelete(req.params.id)
    res.send("data deleted")

})
//update api
app.put("/edit/:id",async(req,res)=>{
    await StuModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data updated")

})



////port setting
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})