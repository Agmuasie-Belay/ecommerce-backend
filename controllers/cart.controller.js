import models from "../models/index.js";

const { Cart, User, Product } = models;

export const addToCart = async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;

    if (!user_id || !product_id || !quantity) {
      return res.status(400).json({
        message: "Please provide user_id, product_id, and quantity",
        status: false,
      });
    }

    const user = await User.findByPk(user_id);
    const product = await Product.findByPk(product_id);
    if (!user) {
      return res.status(404).json({ message: "User not found", status: false });
    }
    if (!product) {
      return res
        .status(404)
        .json({ message: "Product not found", status: false });
    }

    const existingCartItem = await Cart.findOne({
      where: { user_id, product_id },
    });

    let cartItem;
    if (existingCartItem) {
      cartItem = await existingCartItem.update({
        quantity: existingCartItem.quantity + quantity,
      });
    } else {
      cartItem = await Cart.create({ user_id, product_id, quantity });
    }

    res.status(201).json({
      message: "Product added to cart successfully",
      status: true,
      data: cartItem,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to add product to cart",
      status: false,
      data: error.message,
    });
  }
};

export const fetchCartItems = async (req, res) => {
  try {
    const user_id = req.params.user_id;
    if (!user_id) {
      return res.status(400).json({
        message: "User ID is required",
        status: false,
      });
    }
    const cartItems = await Cart.findAll({
      where: { user_id },
      include: [{ model: Product }],
    });

    res.status(200).json({
      message: "Cart items fetched successfully",
      status: true,
      data: cartItems,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to fetch cart items",
      status: false,
      data: error.message,
    });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const id = req.params.id;

    const cartItem = await Cart.findByPk(id);
    if (!cartItem) {
      return res
        .status(404)
        .json({ message: "Cart item not found", status: false });
    }

    await cartItem.update({ quantity });

    res.status(200).json({
      message: "Cart item updated successfully",
      status: true,
      data: cartItem,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update cart item",
      status: false,
      data: error.message,
    });
  }
};

export const deleteCartItem = async (req, res) => {
  try {
    const id = req.params.id;

    const cartItem = await Cart.findByPk(id);
    if (!cartItem) {
      return res
        .status(404)
        .json({ message: "Cart item not found", status: false });
    }

    await cartItem.destroy();

    res.status(200).json({
      message: "Cart item removed successfully",
      status: true,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to remove cart item",
      status: false,
      data: error.message,
    });
  }
};
