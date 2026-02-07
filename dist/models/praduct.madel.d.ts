import { Model } from "sequelize";
export declare class Product extends Model {
    id: number;
    title: string;
    price: number;
    description: string;
    count: number;
    image_url: string;
    categoryId: number;
    readonly createdAt: Date;
    readonly updatedAt: Date;
}
export default Product;
//# sourceMappingURL=praduct.madel.d.ts.map