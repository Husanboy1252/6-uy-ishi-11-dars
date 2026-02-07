import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
import Product from "./praduct.madel.js";
export class ProductImage extends Model {
}
ProductImage.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    image_url: { type: DataTypes.STRING, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false }
}, { sequelize, tableName: "product_images" });
Product.hasMany(ProductImage, { as: 'gallery', foreignKey: 'productId' });
ProductImage.belongsTo(Product, { foreignKey: 'productId' });
//# sourceMappingURL=praduct_img.madel.js.map