import { DataTypes } from "sequelize";

export default function (sequelize) {
  const Cart = sequelize.define(
    "Cart",
    {
      product_id: { type: DataTypes.INTEGER },
      user_id: { allowNull: false, type: DataTypes.INTEGER },
      quantity: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      timestamps: true,
    }
  );

  Cart.associate = (models) => {
    Cart.belongsTo(models.User, { foreignKey: "user_id" });
    Cart.belongsToMany(models.Product, {
      through: "CartItems",
      foreignKey: "cart_id",
    });
  };

  return Cart;
}
