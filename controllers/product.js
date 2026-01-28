import mongoose from "mongoose";
import Product from "../models/Product.js";

const createProduct = async (req, res) => {
  const { name, price, image } = req.body;
  if (!name || !price || !image) {
    return res.status(401).json({ message: "please enter all fields" });
  }
  try {
    const newProduct = await Product.create({
      name,
      price,
      image,
    });
    res.status(201).json({ data: newProduct, message: "Product added" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error" });
  }
};
const deleteProduct = async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ message: "Invalid product id" });
  }
  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ message: "product deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error" });
  }
};

const allProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ data: products });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error" });
  }
};

const singleProduct = async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ message: "Invalid product id" });
  }
  try {
   const product =  await Product.findById(id);
    res.status(200).json({ message: "product found" , data:product });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error" });
  }
}

const updateProduct = async (req, res) => {
  const product = req.body;
  const id = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ message: "Invalid product id" });
  }

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });
    res.status(200).json({ data: updatedProduct, message: "product details updated" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error" });
  }
};

export { createProduct, deleteProduct, allProducts, updateProduct, singleProduct };
