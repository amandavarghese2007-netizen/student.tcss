const mongoose = require('mongoose')

mongoose.connect("mongodb://amanda:amandavarghese@ac-ebxgr2m-shard-00-00.zxnebtd.mongodb.net:27017,ac-ebxgr2m-shard-00-01.zxnebtd.mongodb.net:27017,ac-ebxgr2m-shard-00-02.zxnebtd.mongodb.net:27017/?ssl=true&replicaSet=atlas-jx2rdl-shard-0&authSource=admin&appName=Cluster0")
.then (()=>{
    console.log("db connected")
})
.catch((err)=>{
    console.log(err)
})