const express = require("express");
const mongoose = require("mongoose");

// ✅ ADD THIS LINE
const personRoutes = require("./routes/personRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

// ✅ ROUTE USE
app.use("/", personRoutes);

mongoose
  .connect("mongodb+srv://admin:admin123@people-cluster.ezxaih0.mongodb.net/?appName=people-cluster")
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log(err));

app.listen(PORT, () => {
  console.log('Server running on port ${PORT}');
});