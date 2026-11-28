const mongoose = require("mongoose");
const asyncWrapper = require("../../middlewares/async");
const Company = require("../../models/srjobs/Company");

const createCompany = asyncWrapper(async (req, res) => {
  const company = await Company.create(req.body);
  res.status(201).json({
    success: true,
    message: "Company created successfully.",
    data: company,
  });
});

const allCompany = asyncWrapper(async (req, res) => {
  const companies = await Company.find({}).lean();
  res.status(200).json({
    success: true,
    total: companies.length,
    data: companies,
  });
});

const singleCompany = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid company ID.",
    });
  }

  const company = await Company.findById(id).lean();
  if (!company) {
    return res.status(404).json({
      success: false,
      message: "Company not found.",
    });
  }

  res.status(200).json({
    success: true,
    data: company,
  });
});

const updateCompany = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid company ID.",
    });
  }

  const allowedFields = [
    "compLogoUrl",
    "compName",
    "compCategories",
    "compWebsite",
    "compNumber",
    "compEmail",
    "compAdress",
    "compDetails",
    "social",
  ];

  const updateData = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updateData[field] = req.body[field];
    }
  }

  const company = await Company.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true, runValidators: true },
  ).lean();

  if (!company) {
    return res.status(404).json({
      success: false,
      message: "Company not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Company updated successfully.",
    data: company,
  });
});

const deleteCompany = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid company ID.",
    });
  }

  const company = await Company.findByIdAndDelete(id).lean();
  if (!company) {
    return res.status(404).json({
      success: false,
      message: "Company not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Company deleted successfully.",
    data: company,
  });
});

module.exports = {
  createCompany,
  allCompany,
  singleCompany,
  updateCompany,
  deleteCompany,
};
