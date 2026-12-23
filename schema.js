
const Joi = require("joi");

// Listing Validation
module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        location: Joi.string().required(),
        country: Joi.string().required(),
        price: Joi.number().required().min(0),

        image: Joi.object({
    filename: Joi.string().allow("", null),
    url: Joi.string().allow("", null)
}).allow(null)
    }).required()
});

// Review Validation
module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required().max(200)
    }).required()
});
