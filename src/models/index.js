const userModel = require("./User.model");
const categoryModel = require("./Category.model");
const productModel = require("./Product.model");
const cartItemModel = require("./CartItem.model");
const addressModel = require("./Address.model");
const shippingMethodModel = require("./ShippingMethod.model");
const orderModel = require("./Order.model");
const orderItemModel = require("./OrderItem.model");
const paymentModel = require("./Payment.model");

userModel.hasMany(addressModel, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

addressModel.belongsTo(userModel, {
  foreignKey: "userId",
});

categoryModel.hasMany(productModel, {
  foreignKey: "categoryId",
  onDelete: "SET NULL",
});

productModel.belongsTo(categoryModel, {
  foreignKey: "categoryId",
});

userModel.hasMany(cartItemModel, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

cartItemModel.belongsTo(userModel, {
  foreignKey: "userId",
});

productModel.hasMany(cartItemModel, {
  foreignKey: "productId",
  onDelete: "CASCADE",
});

cartItemModel.belongsTo(productModel, {
  foreignKey: "productId",
});

userModel.hasMany(orderModel, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

orderModel.belongsTo(userModel, {
  foreignKey: "userId",
});

addressModel.hasMany(orderModel, {
  foreignKey: "addressId",
  onDelete: "SET NULL",
});

orderModel.belongsTo(addressModel, {
  foreignKey: "addressId",
});

shippingMethodModel.hasMany(orderModel, {
  foreignKey: "shippingMethodId",
  onDelete: "SET NULL",
});

orderModel.belongsTo(shippingMethodModel, {
  foreignKey: "shippingMethodId",
});

orderModel.hasMany(orderItemModel, {
  foreignKey: "orderId",
  onDelete: "CASCADE",
});

orderItemModel.belongsTo(orderModel, {
  foreignKey: "orderId",
});

productModel.hasMany(orderItemModel, {
  foreignKey: "productId",
  onDelete: "SET NULL",
});

orderItemModel.belongsTo(productModel, {
  foreignKey: "productId",
});

orderModel.hasOne(paymentModel, {
  foreignKey: "orderId",
  onDelete: "CASCADE",
});

paymentModel.belongsTo(orderModel, {
  foreignKey: "orderId",
});

module.exports = {
  userModel,
  categoryModel,
  productModel,
  cartItemModel,
  addressModel,
  shippingMethodModel,
  orderModel,
  orderItemModel,
  paymentModel,
};