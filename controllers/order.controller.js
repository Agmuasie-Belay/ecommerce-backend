import models from "../models/index.js";

const { Order, User, OrderItem, Product } = models;

export const createOrder = async (req, res) => {
  try {
    const { user_id, total_price, items } = req.body; 

    if (!user_id || !total_price || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Please provide all required fields and at least one order item",
        status: false,
      });
    }

    const user = await User.findByPk(user_id);
    if (!user) {
      return res.status(404).json({ message: "User not found", status: false });
    }

    const newOrder = await Order.create({ user_id, total_price });

    const orderItems = await Promise.all(
      items.map(item =>
        OrderItem.create({
          order_id: newOrder.id,
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.price,
        })
      )
    );

    res.status(201).json({
      message: "Order created successfully",
      status: true,
      data: { order: newOrder, items: orderItems },
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to create order",
      status: false,
      data: error.message,
    });
  }
};

export const fetchOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: User },
        {
          model: OrderItem,
          include: [{ model: Product }],
        },
      ],
    });

    res.status(200).json({
      message: "Orders fetched successfully",
      status: true,
      data: orders,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to fetch orders",
      status: false,
    });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const { status } = req.body; 
    const id = req.params.id;

    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ message: "Order not found", status: false });
    }

    await order.update({ status });

    res.status(200).json({
      message: "Order updated successfully",
      status: true,
      data: order,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update order",
      status: false,
      data: error.message,
    });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const id = req.params.id;

    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ message: "Order not found", status: false });
    }

    await OrderItem.destroy({ where: { order_id: order.id } });

    await order.destroy();

    res.status(200).json({
      message: "Order deleted successfully",
      status: true,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete order",
      status: false,
      data: error.message,
    });
  }
};
