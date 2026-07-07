const express = require("express");
const router = express.Router();

const Donor = require("../models/Donor");


// Add donor

router.post("/", async (req, res) => {

try {

const donor = new Donor(req.body);

await donor.save();

res.json({
message: "Donor submitted for approval"
});

}

catch (error) {

res.status(500).json({
error: "Failed to save donor"
});

}

});



// Get approved donors

router.get("/", async (req, res) => {

try {

const donors = await Donor.find({
approved: true
});

res.json(donors);

}

catch (error) {

res.status(500).json({
error: "Failed to fetch donors"
});

}

});



// Get pending donors

router.get("/pending", async (req, res) => {

try {

const donors = await Donor.find({
approved: false
});

res.json(donors);

}

catch (error) {

res.status(500).json({
error: "Failed to fetch pending donors"
});

}

});



// Approve donor  ⭐ IMPORTANT

router.put("/approve/:id", async (req, res) => {

try {

await Donor.findByIdAndUpdate(

req.params.id,

{ approved: true }

);

res.json({
message: "Donor approved"
});

}

catch (error) {

res.status(500).json({
error: "Approval failed"
});

}

});

// Update donor

router.put("/update/:id", async (req, res) => {

try {

const donor =
await Donor.findById(req.params.id);

if (!donor) {

return res.status(404).json({
error: "Donor not found"
});

}

// Update fields
Object.assign(donor, req.body);

await donor.save();

res.json({
message: "Donor updated successfully"
});

}

catch (error) {

res.status(500).json({
error: "Update failed"
});

}

});

// Delete donor

router.delete("/delete/:id", async (req, res) => {

try {

await Donor.findByIdAndDelete(
req.params.id
);

res.json({
message: "Donor deleted"
});

}

catch (error) {

res.status(500).json({
error: "Delete failed"
});

}

});



module.exports = router;