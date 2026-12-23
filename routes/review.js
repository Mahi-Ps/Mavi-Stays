
const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/WrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const { isLoggedIn , isReviewOwner} = require("../middleware.js");
const reviewsController = require("../controllers/reviews.js");


// Review Validation Middleware
const validateReview = (req, res, next) => {

    let { error } = reviewSchema.validate(req.body);

    if (error) {
        let errMsg = error.details
            .map((el) => el.message)
            .join(",");

        throw new ExpressError(400, errMsg);
    }

    next();
};

// Create Review Route
router.post(
    "/:id/reviews",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewsController.createReview)
);

// Delete Review Route
router.delete(
    "/:id/reviews/:reviewId",
    isLoggedIn,
    isReviewOwner,
    wrapAsync(reviewsController.deleteReview)
);

module.exports = router;
