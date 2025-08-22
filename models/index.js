import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

import User from "./user.js";
import Address from "./address.js";
import Product from "./product.js";
import Category from "./category.js";
import ProductImage from "./productImage.js";
import Order from "./order.js";
import OrderItem from "./orderItem.js";
import Cart from "./cart.js";

const models = {
  User: User(sequelize, DataTypes),
  Address: Address(sequelize, DataTypes),
  Product: Product(sequelize, DataTypes),
  Category: Category(sequelize, DataTypes),
  ProductImage: ProductImage(sequelize, DataTypes),
  Order: Order(sequelize, DataTypes),
  OrderItem: OrderItem(sequelize, DataTypes),
  Cart: Cart(sequelize, DataTypes),
};

Object.values(models).forEach((model) => {
  if (model.associate) {
    model.associate(models);
  }
});

export { sequelize };

export default models;
