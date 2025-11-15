import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Seed mock data
router.post("/seed", async (req, res) => {
  const initialProducts = [
    { name: "Laptop", category: "Electronics", price: 1200 },
    { name: "T-Shirt", category: "Clothing", price: 25 },
    { name: "The Great Gatsby", category: "Books", price: 15 },
    { name: "Smartphone", category: "Electronics", price: 800 },
    { name: "Jeans", category: "Clothing", price: 50 },
    { name: "Sapiens", category: "Books", price: 20 },
  ];
  await Product.deleteMany();
  const products = await Product.insertMany(initialProducts);
  res.json(products);
});

export default router;
