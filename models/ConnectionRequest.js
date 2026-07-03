const mongoose = require("mongoose");
let ConnectionRequest = mongoose.Schema({
    connectionStatus: {
        type: String,
        enum: ["pending", "rejected", "accepted"],
        default: "pending",
    },
    investor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    startup: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "startup",
        required: true,
    }
}, { timestamps: true }
);

module.exports = mongoose.model("connectionrequest",ConnectionRequest);
