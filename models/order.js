import { DataTypes } from "sequelize";
export default function (sequelize) {
  const Order = sequelize.define(
    "Order",
    {
      user_id: { allowNull: false, type: DataTypes.INTEGER },
            status: {
        type: DataTypes.ENUM("pending", "shipped", "delivered"),
        defaultValue: "pending",
      },

    },
    {
      timestamps: true,
    }
  );

  Order.associate = (models) => {
    Order.belongsTo(models.User, { foreignKey: "user_id" });
    Order.hasMany(models.OrderItem, { foreignKey: "order_id" });
  };

  return Order;
}
