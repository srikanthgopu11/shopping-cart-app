require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Item = require('./models/Item');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

async function seedDatabase() {
  try {
    const count = await Item.countDocuments();
    if (count === 0) {
      const products = [
        { name: "iPhone 15 Pro", price: 999, image: "https://loremflickr.com/500/500/iphone,smartphone" },
        { name: "MacBook Air M2", price: 1199, image: "https://loremflickr.com/500/500/macbook,laptop" },
        { name: "Apple Watch Ultra", price: 799, image: "https://loremflickr.com/500/500/applewatch,smartwatch" },
        { name: "AirPods Max", price: 549, image: "https://loremflickr.com/500/500/headphones,audio" },
        { name: "iPad Pro", price: 899, image: "https://loremflickr.com/500/500/ipad,tablet" },
        { name: "Samsung S24 Ultra", price: 1299, image: "https://loremflickr.com/500/500/samsung,phone" },
        { name: "Sony WH-1000XM5", price: 399, image: "https://loremflickr.com/500/500/sony,headphones" },
        { name: "Nintendo Switch", price: 299, image: "https://loremflickr.com/500/500/nintendo,switch" },
        { name: "GoPro Hero 12", price: 399, image: "https://loremflickr.com/500/500/gopro,camera" },
        { name: "PlayStation 5", price: 499, image: "https://loremflickr.com/500/500/playstation,console" }
      ];
      await Item.insertMany(products);
      console.log("✅ Store initialized with 10 products.");
    }
  } catch (err) {
    console.error("Seeding error:", err);
  }
}

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    seedDatabase(); 
  })
  .catch(err => console.error("MongoDB Connection Error:", err));

// Route Registration
app.use('/users', require('./routes/userRoutes'));
app.use('/items', require('./routes/itemRoutes'));
app.use('/carts', require('./routes/cartRoutes'));
app.use('/orders', require('./routes/orderRoutes'));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});