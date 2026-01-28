import express from "express";
import {
  createProduct,
  deleteProduct,
  allProducts,
  updateProduct,
  singleProduct
} from "../controllers/product.js";

const router = express.Router();

router.get("/", allProducts);
router.get("/:id", singleProduct);
router.post("/", createProduct);
router.delete("/:id", deleteProduct);
router.put("/:id", updateProduct);
export default router;
