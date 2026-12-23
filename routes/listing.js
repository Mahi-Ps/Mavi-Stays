
const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/WrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");

const { isLoggedIn, isOwner } = require("../middleware.js");
const listingsController = require("../controllers/listings.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// Validation Middleware
const validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);

    if (error) {
        const errMsg = error.details
            .map((el) => el.message)
            .join(",");

        throw new ExpressError(400, errMsg);
    }

    next();
};

// Index Route
router.get("/", wrapAsync(listingsController.index));

// New Route
router.get("/new", isLoggedIn, listingsController.newListing);

// Show Route
router.get("/:id", wrapAsync(listingsController.showListing));

// Create Route
// router.post(
//     "/",
//     isLoggedIn,
//     upload.single("listing[image]"),
//     validateListing,
//     wrapAsync(listingsController.createListing)
// );


router.post(
    "/",
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingsController.createListing)
);

// Edit Route
router.get(
    "/:id/edit",
    isLoggedIn,
    upload.single("listing[image]"),
    isOwner,
    wrapAsync(listingsController.editListing)
);

// Update Route
router.put(
    "/:id",
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingsController.updateListing)
);

// Delete Route
router.delete(
    "/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(listingsController.deleteListing)
);

module.exports = router;
