import { DataTypes, Model, type Optional } from "sequelize";
import sequelize from "../config/config.js";
import Category from "./category_madel.js";

// 1. Modelda bo'lishi kerak bo'lgan barcha ustunlar ro'yxati
interface ProductAttributes {
  id: number;
  title: string;
  price: number;
  description?: string;
  count: number;
  image_url?: string;
  categoryId: number;
}

interface ProductCreationAttributes extends Optional<ProductAttributes, "id"> {}

export class Product extends Model {
  id!: number;
  title!: string;
  price!: number;
  description!: string;
  count!: number;
  image_url!: string;
  categoryId!: number;

  readonly createdAt!: Date;
  readonly updatedAt!: Date;
}

Product.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    count: { type: DataTypes.INTEGER, defaultValue: 0 },
    image_url: { type: DataTypes.STRING, allowNull: true },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Category, key: "id" },
    },
  },
  {
    sequelize,
    tableName: "products",
    timestamps: true,
  },
);

export default Product;
