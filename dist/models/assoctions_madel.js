import Product from "./praduct.madel.js";
import Category from "./category_madel.js";
import { ProductImage } from "./praduct_img.madel.js";
import { Auth } from "./auth-madel.js";
import Cart from "./cart_madel.js";
import CartItem from "./cart_item_madel.js";
import Order from "./order_madel.js";
const setupAssociations = () => {
    Product.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
    Category.hasMany(Product, { foreignKey: "categoryId", as: "products" });
    Product.hasMany(ProductImage, { foreignKey: "productId", as: "gallery" });
    ProductImage.belongsTo(Product, { foreignKey: "productId" });
    Auth.hasOne(Cart, { foreignKey: "userId" });
    Cart.belongsTo(Auth, { foreignKey: "userId" });
    Cart.hasMany(CartItem, { foreignKey: "cartId", as: "items" });
    CartItem.belongsTo(Cart, { foreignKey: "cartId" });
    Product.hasMany(CartItem, { foreignKey: "productId" });
    CartItem.belongsTo(Product, { foreignKey: "productId", as: "product" });
    Auth.hasMany(Order, { foreignKey: "userId" });
    Order.belongsTo(Auth, { foreignKey: "userId" });
};
export default setupAssociations;
//# sourceMappingURL=assoctions_madel.js.map