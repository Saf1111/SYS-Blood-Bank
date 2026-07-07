const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Create app FIRST
const app = express();

// Routes
const donorRoutes =
require("./routes/donorRoutes");

const requestRoutes =
require("./routes/requestRoutes");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* Default Page */

app.get("/", (req, res) => {
res.sendFile(__dirname + "/public/index.html");
});

/* MongoDB */

mongoose.connect(
"mongodb://127.0.0.1:27017/bloodbank"
)

.then(() =>
console.log("MongoDB Connected"))

.catch(err =>
console.log(err));

/* API Routes */

app.use("/api/donors", donorRoutes);

app.use("/api/requests", requestRoutes);

/* Start Server */

const PORT = 5000;

app.listen(PORT, () => {

console.log(
`Server running on port ${PORT}`
);

});