import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
import Cart from "./cart_madel.js";
import Product from "./praduct.madel.js";
export class CartItem extends Model {
}
CartItem.init({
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
        onDelete: "CASCADE",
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
}, {
    sequelize,
    tableName: "cart_items",
    timestamps: true,
});
export default CartItem;
//# sourceMappingURL=cart_item_madel.js.map