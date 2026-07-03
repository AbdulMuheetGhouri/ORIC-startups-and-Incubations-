const mongoose = require("mongoose");

let StartupSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    abstract: {
        type: String,
        required: true,
        maxLength: 250
    },
    description:{
        type: String,
        required: true,
    },
    level: {
        type: String,
        required: true,
        enum: ["idea","prototype","businessModel"]
    },
    status: {
        type: String,
        enum: ["pending","approved","rejected"],
        default: "pending"
    },
    submittedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
}, {timestamps: true});


module.exports = mongoose.model("startup",StartupSchema);