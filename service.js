const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const courseRoutes = require("./routes/courseRoutes");
const notFoundMiddleware = require("./middleware/notFoundMiddleware");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);

// 404 Handler (must come before error handler)
app.use(notFoundMiddleware);

// Global Error Handler (must be last)
app.use(errorMiddleware);

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});