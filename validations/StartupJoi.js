const joi = require("joi");
const StartupJoiSchema = joi.object({
    title: joi.string().trim().required(),
    abstract: joi.string().trim().required().max(250),
    description: joi.string().trim().required(),
    level: joi.string().required().trim().valid("idea", "prototype", "businessModel"),
    status: joi.string().trim().valid("pending", "approved", "rejected").default("pending"),
});

module.exports = StartupJoiSchema;