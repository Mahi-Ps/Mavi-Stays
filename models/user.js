const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const { default: passportLocalMongoose } = require("passport-local-mongoose");

const userSchema = new Schema({
    username: String,
    password: String,
    email:{ type: String, unique: true, required: true },

});

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model("User", userSchema);
