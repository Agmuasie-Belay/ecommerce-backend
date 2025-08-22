import {DataTypes} from 'sequelize';
export default function (sequelize){
  const Category = sequelize.define("Category", {
    name: DataTypes.STRING,
  });

  Category.associate = (models) => {
    Category.hasMany(models.Product, { foreignKey: "category_id" });
  };

  return Category;
};
