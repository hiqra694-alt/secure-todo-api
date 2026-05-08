const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); 

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Database connection error:", err));

// --- ROUTES ---
app.use("/api/auth", require("./routes/authRoutes")); 
app.use("/api/todos", require("./routes/todoRoutes")); // <-- NEW LINE ADDED HERE

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});