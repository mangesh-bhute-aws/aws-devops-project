const express = require('express');
const app = express();

const { connectDB } = require("./config/database");
const productRoutes = require("./routes/product.routes");

app.use(express.json());

// Register Product Routes
app.use("/api/products", productRoutes);

// Welcome API
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Welcome to AWS DevOps CI/CD Project",
    application: "Node.js Application",
    version: "1.0.0"
  });
});

// Health check API
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "AWS DevOps project is running",
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Application startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;