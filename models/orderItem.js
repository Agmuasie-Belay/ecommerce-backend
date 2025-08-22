import { DataTypes } from "sequelize";
export default function (sequelize) {
  const OrderItem = sequelize.define(
    "OrderItem",
    {
      product_id: {
        type: DataTypes.INTEGER,
        
      },
      order_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull:false
      },
    },
    {
      timestamps: true,
    }
  );

  OrderItem.associate = (models) => {
    OrderItem.belongsTo(models.Order, { foreignKey: "order_id" });
    OrderItem.belongsTo(models.Product, { foreignKey: "product_id" });
  };

  return OrderItem;
}
