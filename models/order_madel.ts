import { DataTypes, Model, type Optional } from "sequelize";
import sequelize from "../config/config.js";
import { Auth } from "./auth-madel.js";

interface OrderAttributes {
  id: number;
  userId: number;
  items: any; 
  totalPrice: number;
  status: string;
  address:string;
  workplace?: string;
  email: string;
  paymentMethod: 'naxt' | 'card'
}

interface OrderCreationAttributes extends Optional<OrderAttributes, "id"> {}

 class Order extends Model {
  id!: number;
  userId!: number;
  items!: any;
  totalPrice!: number;
  status!: string;
  address!:string;
  workplace?: string;
  email!: string;
  paymentMethod!: 'naxt' | 'card'

}

Order.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Auth, key: "id" },
    },
    items: {
      type: DataTypes.JSONB, // Mahsulotlar ro'yxatini JSON qilib saqlaymiz
      allowNull: false,
    },
    totalPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
     address: { type: DataTypes.STRING, allowNull: false },
    workplace: { type: DataTypes.STRING, allowNull: true },
    email: { type: DataTypes.STRING, allowNull: false },
    paymentMethod: { 
      type: DataTypes.ENUM('CASH', 'CARD'), 
      allowNull: false 
    },
    status: { type: DataTypes.STRING, defaultValue: "PENDING" },
  },
  { sequelize, tableName: "orders", timestamps: true }
);

export default Order;
