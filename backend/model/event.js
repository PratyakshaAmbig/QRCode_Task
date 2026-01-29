const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
    eventName:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phoneNumber:{
        type:String,
        required:true
    },
    eventStartTime:{
        type:Date,
        required:true
    },
    maxMembers:{
        type:Number,
        default:5
    },
    scannedCount:{
        type:Number,
        default:0
    }
})

const Event = mongoose.model("Event", eventSchema);

module.exports={Event};