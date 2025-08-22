import { DataTypes } from "sequelize";
export default function (sequelize) {
  const Address = sequelize.define(
    "Address",
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      user_id: { allowNull: false,type: DataTypes.INTEGER },
    },
    {
      timestamps: true,
    }
  );

  Address.associate = (models) => {
    Address.belongsTo(models.User, { foreignKey: "user_id" });
  };

  return Address;
}
