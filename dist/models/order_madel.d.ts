import { Model } from "sequelize";
declare class Order extends Model {
    id: number;
    userId: number;
    items: any;
    totalPrice: number;
    status: string;
    address: string;
    workplace?: string;
    email: string;
    paymentMethod: 'naxt' | 'card';
}
export default Order;
//# sourceMappingURL=order_madel.d.ts.map