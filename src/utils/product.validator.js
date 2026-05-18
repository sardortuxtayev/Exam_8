const Joi = require("joi");

const productValidator = Joi.object({
  name: Joi.string().required(),
  price: Joi.number().required(),
  categoryId: Joi.string().required(),
  description: Joi.string().optional(),
  stock: Joi.number().optional(),
  
  image: Joi.string().optional() 
});

module.exports = { productValidator };