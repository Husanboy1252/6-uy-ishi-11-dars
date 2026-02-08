import Product from "./praduct.madel.js";
import Category from "./category_madel.js";
import { ProductImage } from "./praduct_img.madel.js";
import { Auth } from "./auth-madel.js";
import Cart from "./cart_madel.js";
import CartItem from "./cart_item_madel.js";
import Order from "./order_madel.js";

const setupAssociations = () => {
  // Product <-> Category
  Product.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
  Category.hasMany(Product, { foreignKey: "categoryId", as: "products" });

  //  Product <-> ProductImage (Gallery)
  Product.hasMany(ProductImage, { foreignKey: "productId", as: "gallery" });
  ProductImage.belongsTo(Product, { foreignKey: "productId" });

  //  User (Auth) <-> Cart
  Auth.hasOne(Cart, { foreignKey: "userId" });
  Cart.belongsTo(Auth, { foreignKey: "userId" });

  // 4. Cart <-> CartItem
  Cart.hasMany(CartItem, { foreignKey: "cartId", as: "items" });
  CartItem.belongsTo(Cart, { foreignKey: "cartId" });

  // Product <-> CartItem
  Product.hasMany(CartItem, { foreignKey: "productId" });
  CartItem.belongsTo(Product, { foreignKey: "productId", as: "product" });

  //  User (Auth) <-> Order
  Auth.hasMany(Order, { foreignKey: "userId" });
  Order.belongsTo(Auth, { foreignKey: "userId" });
};

export default setupAssociations;
