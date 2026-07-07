const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({

name: String,

age: Number,

houseName: String,

location: String,   // Palachira

country: String,    // India / UAE / Qatar

bloodGroup: String,

donationType: String,

phone: String,

lastDonationDate: Date,

currentStatus: {
type: String,
default: "In India"
},

availability: {
type: String,
default: "Available"
},

approved: {
type: Boolean,
default: false
}

});

module.exports =
mongoose.model("Donor", donorSchema);