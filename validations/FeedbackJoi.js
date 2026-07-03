const joi = require("joi");
const feedbackJoiSchema = joi.object({
    category: joi.string().trim().valid("bug","suggestion","complaint","general").required(),
    feedbackDescription: joi.string().trim().required().messages({
        "any.required": "please write your feedback in description.",
        "string.empty": "feedback cannot be empty."
    })
});
module.exports = feedbackJoiSchema;
