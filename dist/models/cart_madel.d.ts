import { Model } from "sequelize";
export declare class Cart extends Model {
    id: number;
    userId: number;
    readonly createdAt: Date;
    readonly updatedAt: Date;
    items: any;
}
export default Cart;
//# sourceMappingURL=cart_madel.d.ts.map