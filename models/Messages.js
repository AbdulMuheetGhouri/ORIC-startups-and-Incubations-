const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    connectionRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ConnectionRequest",
      required: true,
    },

sender: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: "senderModel",
},

senderModel: {
    type: String,
    enum: ["User", "Startup"],
    required: true,
},

senderName: {
    type: String,
    required: true,
},

senderRole: {
    type: String,
    required: true,
},


    text: {
      type: String,
      required: true,
      trim: true,
    },

    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Message", messageSchema);