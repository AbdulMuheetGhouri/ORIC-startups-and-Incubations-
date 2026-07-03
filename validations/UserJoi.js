const joi = require("joi");
const userJoiSchema = joi.object({
    fullName: joi.string().trim().required(),
    email: joi.string().trim().email().required().pattern(/(\.muet\.edu\.pk|\.com)$/).messages({
        "string.pattern.base": "Email must end with .muet.edu.pk or .com",
    }),
    password: joi.string().trim().pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[-!@#$%^&*])[A-Za-z\d-!@#$%^&*]+$/).required().min(5).max(30).messages({
        "string.pattern.base": "password must contain atleast 1 uppercase, 1 lowercase, 1 digit and 1 of the special characters \' -!@#$%^&*\ '.",
        "string.min": "password must contain at least 5 characters.",
        "string.max": "password must contain at most 30 characters.",
    }),
    username: joi.string().required().trim(),
    role: joi.string().valid("faculty", "student", "investor").required(),
    companyName: joi.string().trim().when('role', {
        is: "investor",
        then: joi.string().trim().required(),
        otherwise: joi.string().trim().allow("").optional(),
    }),
    orgEmail: joi.string().trim().email().when('role', {
        is: "investor",
        then: joi.string().trim().required(),
        otherwise: joi.string().trim().allow("").optional(),
    }),
    location: joi.string().trim().when('role', {
        is: "investor",
        then: joi.string().trim().required(),
        otherwise: joi.string().trim().allow("").optional(),
    }),
    website: joi.string().trim().uri().when('role', {
        is: "investor",
        then: joi.string().trim().required(),
        otherwise: joi.string().trim().allow("").optional(),

    }).messages({
        "string.uri": "website must be valid"
    }),
});
module.exports = userJoiSchema;
