import { Model } from "sequelize";
export declare class CartItem extends Model {
    id: number;
    cartId: number;
    productId: number;
    quantity: number;
    readonly createdAt: Date;
    readonly updatedAt: Date;
}
export default CartItem;
//# sourceMappingURL=cart_item_madel.d.ts.map