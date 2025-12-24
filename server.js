const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// Routes
const courseRouter = require("./routes/courseRouter");
app.use("/courses", courseRouter);

// MongoDB connection
// MongoDB connection
// Using Direct Connection to Shard 0 (Bypassing ReplicaSet discovery which is timing out)
const uri = "mongodb://sohila_new:sohila_new_password@ac-eorlpfl-shard-00-01.lpzmaoc.mongodb.net:27017/test?ssl=true&authSource=admin&directConnection=true";

mongoose.connect(uri)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Connection Error:", err));

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
