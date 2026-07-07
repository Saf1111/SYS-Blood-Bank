const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({

patientName: String,

donationType: String, // Blood or Platelets

bloodGroup: String,

hospital: String,

units: Number,

urgency: String,

contact: String,

date: {

type: Date,

default: Date.now

}

});

module.exports =
mongoose.model("Request", requestSchema);