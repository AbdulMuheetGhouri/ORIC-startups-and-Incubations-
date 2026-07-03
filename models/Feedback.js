const mongoose = require("mongoose");
const Feedback = mongoose.Schema({
    feedbackBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    category: {
        type:String,
        enum: ["bug","suggestion","complaint","general"],
        default: "general",
    },
    feedbackDescription: {
        type: String,
        required: true
    },
},{timestamps: true});

module.exports = mongoose.model("feedback",Feedback);