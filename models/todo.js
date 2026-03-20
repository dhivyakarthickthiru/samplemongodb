const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    "title": String,
    "description": String,
    "isCompleted": {
        default: false,
        type: Boolean
    },
    "user":{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
}, { timestamps: true });

module.exports = mongoose.model("Todo", todoSchema, "todos");
