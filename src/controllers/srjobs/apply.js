const asyncWrapper = require("../../middlewares/async");
const Apply = require("../../models/srjobs/Apply");

const createApplyJob = asyncWrapper(async (req, res) => {
  const { applierInf, jobInf } = req.body;

  if (!applierInf || !jobInf) {
    return res.status(400).json({
      success: false,
      message: "applierInf and jobInf are required.",
    });
  }

  const existingApplication = await Apply.findOne({ applierInf, jobInf }).lean();
  if (existingApplication) {
    return res.status(409).json({
      success: false,
      message: "You have already applied for this job.",
    });
  }

  const application = await Apply.create(req.body);
  res.status(201).json({
    success: true,
    message: "Successfully applied.",
    data: application,
  });
});

const allJobApplications = asyncWrapper(async (req, res) => {
  const { id } = req.query;
  const filter = !id || id === "all" ? {} : { applierInf: id };

  const applications = await Apply.find(filter)
    .populate("applierInf")
    .populate("jobInf")
    .lean();

  res.status(200).json({
    success: true,
    total: applications.length,
    data: applications,
  });
});

module.exports = {
  createApplyJob,
  allJobApplications,
};
