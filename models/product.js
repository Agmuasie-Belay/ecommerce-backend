import { DataTypes } from "sequelize";
export default function (sequelize) {
  const Product = sequelize.define(
    "Product",
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      price: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      timeStamps: true,
    }
  );

  // Product.associate = (models) => {

  //   Product.belongsTo(models.Category, { foreignKey: "category_id" });
  //   Product.hasMany(models.ProductImage, { foreignKey: "product_id" });
  //   Product.hasMany(models.OrderItem, { foreignKey: "product_id" });
  //   Product.hasMany(models.Cart, { foreignKey: "product_id" });
  // };

  Product.associate = (models) => {
    Product.belongsTo(models.User, { foreignKey: "user_id" });
    Product.belongsTo(models.Category, { foreignKey: "category_id" });
    Product.hasMany(models.ProductImage, { foreignKey: "product_id" });
    Product.hasMany(models.OrderItem, { foreignKey: "product_id" });
    Product.belongsToMany(models.Cart, {
      through: "CartItems", 
      foreignKey: "product_id",
    });
  };

  return Product;
}
