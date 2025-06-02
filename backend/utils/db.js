const mongoose=require('mongoose')



const connectdb=async()=>{
    try{
        await mongoose.connect('mongodb+srv://root123:root@cluster0.jha4jws.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
        });
        console.log("mongo connected");
    }catch(err){
        console.log("db not connected");
        process.exit();
    }
};
module.exports = connectdb;