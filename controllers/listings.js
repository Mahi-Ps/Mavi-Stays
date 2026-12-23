
const Listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapBoxToken = process.env.MAP_TOKEN;
const baseClient = mbxGeocoding({ accessToken: mapBoxToken });


// Index Route
module.exports.index = async (req, res) => {

    let { search } = req.query;

    let filter = {};

    if (search) {
        filter = {
            $or: [
                { title: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
                { country: { $regex: search, $options: "i" } }
            ]
        };
    }

    const allListings = await Listing.find(filter);

    res.render("listings/index.ejs", { allListings });
};

// New Route
module.exports.newListing = (req, res) => {
    res.render("listings/new.ejs");
};

// Show Route
module.exports.showListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", {
        listing,
        user: req.user
    });
};

// Create Route
// module.exports.createListing = async (req, res) => {
//     console.log("BODY:", req.body);
//     console.log("FILE:", req.file);

//     if (!req.body.listing) {
//         throw new ExpressError(400, "Send valid data for Listing");
//     }

//     if (!req.file) {
//         throw new ExpressError(400, "Please upload a listing image");
//     }

//     const listing = new Listing(req.body.listing);

//     listing.owner = req.user._id;

//     listing.image = {
//         url: req.file.path,
//         filename: req.file.filename
//     };

//     await listing.save();

//     req.flash("success", "New listing created!");
//     res.redirect("/listings");
// };

module.exports.createListing = async (req, res) => {

   // geocoding with proximity
  let response= await baseClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1,
})
  .send();
  
//   console.log(response);
//    res.send(response.body.features[0].geometry.coordinates);
    console.log("CREATE LISTING ROUTE HIT");
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    if (!req.body.listing) {
        throw new ExpressError(400, "Send valid data for Listing");
    }

    if (!req.file) {
        throw new ExpressError(400, "Please upload an image");
    }

    const listing = new Listing(req.body.listing);

    listing.owner = req.user._id;

    listing.image = {
        url: req.file.path,
        filename: req.file.filename
    };

    listing.geometry = response.body.features[0].geometry;
    await listing.save();

    console.log("LISTING SAVED:", listing);

    req.flash("success", "New listing created!");
    res.redirect("/listings");
};



// Edit Route
module.exports.editListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload/", "/upload/w_300,h_300,c_fill/");

    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

// Update Route
module.exports.updateListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findByIdAndUpdate(
        id,
        req.body.listing,
        {
            runValidators: true,
            new: true
        }
    );

    if (req.file) {
        listing.image = {
            url: req.file.path,
            filename: req.file.filename
        };

        await listing.save();
    }

    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${listing._id}`);
};

// Delete Route
module.exports.deleteListing = async (req, res) => {
    const { id } = req.params;

    const deletedListing = await Listing.findByIdAndDelete(id);

    if (!deletedListing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    req.flash("success", "Listing deleted successfully!");
    res.redirect("/listings");
};

