import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
import { Auth } from "./auth-madel.js";
export class Cart extends Model {
}
Cart.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
            model: Auth,
            key: "id"
        },
        onDelete: "CASCADE",
    },
}, {
    sequelize,
    tableName: "carts",
    timestamps: true,
});
export default Cart;
//# sourceMappingURL=cart_madel.js.map