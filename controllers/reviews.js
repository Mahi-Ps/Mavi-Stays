const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

module.exports.createReview = async (req, res) => {

        // Find Listing
        let listing = await Listing.findById(req.params.id);

        // Create New Review
        let newReview = new Review(req.body.review);
        newReview.author = req.user._id;
        // Push Review into Listing
        listing.reviews.push(newReview);

        // Save Review
        await newReview.save();

        // Save Listing
        await listing.save();

        console.log("New review added");
        req.flash("success", "New review added successfully!");
        res.redirect(`/listings/${listing._id}`);
    }


module.exports.deleteReview = async (req, res) => {

        let { id, reviewId } = req.params;

        // Remove Review ID from Listing
        await Listing.findByIdAndUpdate(id, {
            $pull: { reviews: reviewId }
        });

        // Delete Review from Review Collection
        await Review.findByIdAndDelete(reviewId);
        req.flash("success", "Review deleted successfully!");
        res.redirect(`/listings/${id}`);
    }