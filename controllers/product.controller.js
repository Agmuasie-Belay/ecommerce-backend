import models from "../models/index.js";

const { Product, Category, ProductImages, OrderItem, Cart } = models;

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category_id, quantity } = req.body;

    if (!name || !description || !price || !category_id || !quantity) {
      return res.status(400).json({
        message: "Please provide all fields",
        status: false,
      });
    }

    const newProduct = await Product.create({
      name,
      description,
      price,
      category_id,
      quantity,
    });

    res.status(201).json({
      message: "Product created successfully",
      status: true,
      data: newProduct,
    });
  } catch (error) {
    res.status(400).json({
      message: "Creating a new product failed",
      status: false,
      data: error.message,
    });
  }
};

export const fetchProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        { model: Category },
        { model: ProductImages },
        { model: OrderItem },
        { model: Cart },
      ],
    });

    res.status(200).json({
      message: "Products fetched successfully",
      status: true,
      data: products,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to fetch products",
      status: false,
      data: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category_id, quantity } = req.body;
    const id = req.params.id;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found", status: false });
    }

    await product.update({ name, description, price, category_id, quantity });

    res.status(200).json({
      message: "Product updated successfully",
      status: true,
      data: product,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update product",
      status: false,
      data: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found", status: false });
    }

    await product.destroy();

    res.status(200).json({
      message: "Product deleted successfully",
      status: true,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete product",
      status: false,
      data: error.message,
    });
  }
};
