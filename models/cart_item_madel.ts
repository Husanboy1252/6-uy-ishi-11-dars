import { DataTypes, Model, type Optional } from "sequelize";
import sequelize from "../config/config.js";
import Cart from "./cart_madel.js";
import Product from "./praduct.madel.js"; 

interface CartItemAttributes {
  id: number;
  cartId: number;
  productId: number;
  quantity: number;
}

// 2. Yangi yaratishda 'id' ixtiyoriy bo'lishi uchun
interface CartItemCreationAttributes extends Optional<CartItemAttributes, "id"> {}

export class CartItem extends Model {
  id!: number;
  cartId!: number;
  productId!: number;
  quantity!: number;

  readonly createdAt!: Date;
  readonly updatedAt!: Date;
}

CartItem.init(
  {
    id: { 
      type: DataTypes.INTEGER, 
      autoIncrement: true, 
      primaryKey: true 
    },
    cartId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { 
        model: Cart, 
        key: "id" 
      },
      onDelete: "CASCADE", // Savat o'chsa, mahsulotlar ham o'chadi
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { 
        model: Product, 
        key: "id" 
      },
      onDelete: "CASCADE",
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: 1, 
      }
    },
  },
  {
    sequelize,
    tableName: "cart_items",
    timestamps: true,
  },
);

export default CartItem;
