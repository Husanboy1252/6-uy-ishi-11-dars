import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
import Category from "./category_madel.js";
export class Product extends Model {
}
Product.init({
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
}, {
    sequelize,
    tableName: "products",
    timestamps: true,
});
export default Product;
//# sourceMappingURL=praduct.madel.js.map