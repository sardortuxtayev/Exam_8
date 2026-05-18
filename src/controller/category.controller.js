const { categoryModel } = require("../models"); 
const { categoryValidator } = require("../utils/category.validator");
const { globalError, ClientError } = require("shokhijakhon-error-handler");

module.exports = {
  async CREATE_CATEGORY(req, res) {
    try {
      let category = req.body;
      await categoryValidator.validateAsync(category);
      let findCategory = await categoryModel.findOne({ where: { name: category.name } });
      if (findCategory) throw new ClientError("Bu kategoriya allaqachon mavjud!", 400);

      let newCategory = await categoryModel.create(category);

      return res.status(201).json({
        message: "Kategoriya muvaffaqiyatli yaratildi!",
        status: 201,
        category: newCategory
      });
    } catch (error) {
      return globalError(error, res);
    }
  },
};