const asyncWrapper = require("../../middlewares/async");
const HostelPricing = require("../../models/srhostel/HostelPricing");

const getPricingByPath = asyncWrapper(async (req, res) => {
  const { path } = req.params;
  const selectPack = await HostelPricing.findOne({ path });

  if (!selectPack) {
    return res.status(404).json({ message: "Hostel pricing not found" });
  }

  res.status(200).json(selectPack);
});

module.exports = {
  getPricingByPath,
};
