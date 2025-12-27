const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// routes
const homeRoutes = require("./routes/home.routes");
app.use("/api/homes", homeRoutes);

// mongo connect
const mongoUri = 'mongodb+srv://elbekrustamov173_db_user:yAl7zpWF5WOmZb8c@cluster0.s6a5hrc.mongodb.net/realestate?appName=Cluster0';

if (!mongoUri) {
  console.error("MONGO_URI topilmadi (.env)");
  process.exit(1);
}

mongoose.connect(mongoUri)
  .then(() => console.log("MongoDB connected"))
  .catch(err => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
