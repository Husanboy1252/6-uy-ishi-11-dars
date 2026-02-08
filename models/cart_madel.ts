import { DataTypes, Model, type Optional } from "sequelize";
import sequelize from "../config/config.js";
import { Auth } from "./auth-madel.js"; // Auth modelini import qilamiz

interface CartAttributes {
  id: number;
  userId: number;
}

interface CartCreationAttributes extends Optional<CartAttributes, "id"> {}

export class Cart extends Model {
  id!: number;
  userId!: number;

  readonly createdAt!: Date;
  readonly updatedAt!: Date;
    items: any;
}

Cart.init(
  {
    id: { 
      type: DataTypes.INTEGER, 
      autoIncrement: true, 
      primaryKey: true 
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true, // Har bir foydalanuvchida faqat bitta faol savat bo'ladi
      references: { 
        model: Auth, // User emas, Auth modeli bilan bog'laymiz
        key: "id" 
      },
      onDelete: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "carts",
    timestamps: true,
  }
);

export default Cart;
