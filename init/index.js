const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/mavistays";

const initDB = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("Connected to DB");

        // Find registered user
        const user = await User.findOne({});

        if (!user) {
            throw new Error("No user found! Please register first.");
        }

        // Delete old listings
        await Listing.deleteMany({});

        // Assign owner to every listing
        const updatedListings = initData.data.map((listing) => {
            return {
                ...listing,
                owner: user._id
            };
        });

        // Insert all listings
        await Listing.insertMany(updatedListings);

        console.log("All listings initialized with owner!");
        console.log("Owner ID:", user._id);

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.connection.close();
    }
};

initDB();