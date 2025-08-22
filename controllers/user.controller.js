import models from "../models/index.js";
const { User, Product, Order, Cart } = models;

export const createUser = async (req, res) => {
  try {
    const { first_name, last_name, phone_number } = req.body;

    if (!first_name || !last_name || !phone_number) {
      return res.status(400).json({
        message: "Missing required fields",
        status: false,
      });
    }

    const newUser = await User.create({ first_name, last_name, phone_number });

    res.status(201).json({
      message: "User created successfully",
      status: true,
      data: newUser,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to create user",
      status: false,
      data: error.message,
    });
  }
};

export const fetchUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      include: [
        { model: Product },
        { model: Order },
        { model: Cart },
      ],
    });

    res.status(200).json({
      message: "Users fetched successfully",
      status: true,
      data: users,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to fetch users",
      status: false,
      data: error.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { first_name, last_name, phone_number } = req.body;
    const id = req.params.id;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        status: false,
      });
    }

    await user.update({ first_name, last_name, phone_number });

    res.status(200).json({
      message: "User updated successfully",
      status: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update user",
      status: false,
      data: error.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        status: false,
      });
    }

    await user.destroy();

    res.status(200).json({
      message: "User deleted successfully",
      status: true,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete user",
      status: false,
      data: error.message,
    });
  }
};
