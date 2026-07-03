const joi = require("joi");
const MessagesJoiSchema = joi.object({

    senderModel: joi.string().trim().valid("User","Startup").required(),
    senderName: joi.string().trim().required(),
    senderRole: joi.string().trim().required(),
    text: joi.string().trim().required(),
});
module.exports = MessagesJoiSchema;
