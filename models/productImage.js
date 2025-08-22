import { DataTypes } from "sequelize";
export default function (sequelize)  {
  const ProductImage = sequelize.define("ProductImage", {
    image: {
      type: DataTypes.STRING,
    },
    product_id:{
      type: DataTypes.INTEGER,
      allowNull: false,
    }
  });

  ProductImage.associate = (models) => {
    ProductImage.belongsTo(models.Product, { foreignKey: "product_id" });
  };

  return ProductImage;
};