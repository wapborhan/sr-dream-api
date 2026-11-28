const asyncWrapper = require("../../middlewares/async");
const Bookmark = require("../../models/srjobs/Bookmark");

const createBookmark = asyncWrapper(async (req, res) => {
  const { jobId, bookmarkerEmail } = req.body;

  if (!jobId || !bookmarkerEmail) {
    return res.status(400).json({
      success: false,
      message: "Job ID and User Email are required.",
    });
  }

  const existingBookmark = await Bookmark.findOne({
    jobId,
    bookmarkerEmail,
  }).lean();

  if (existingBookmark) {
    return res.status(409).json({
      success: false,
      message: "Bookmark already exists for this job and user.",
    });
  }

  const bookmark = await Bookmark.create(req.body);
  res.status(201).json({
    success: true,
    message: "Bookmarked successfully.",
    data: bookmark,
  });
});

const allBookmark = asyncWrapper(async (req, res) => {
  const { email } = req.query;
  const filter = !email || email === "all" ? {} : { bookmarkerEmail: email };

  const bookmarks = await Bookmark.find(filter).populate("jobId").lean();

  res.status(200).json({
    success: true,
    total: bookmarks.length,
    data: bookmarks,
  });
});

const deleteBookmark = asyncWrapper(async (req, res) => {
  const { jobId } = req.params;
  const { email } = req.query;

  if (!jobId || !email) {
    return res.status(400).json({
      success: false,
      message: "Job ID and User Email are required.",
    });
  }

  const bookmark = await Bookmark.findOneAndDelete({
    jobId,
    bookmarkerEmail: email,
  }).lean();

  if (!bookmark) {
    return res.status(404).json({
      success: false,
      message: "Bookmark not found for this user and job.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Bookmark deleted successfully.",
  });
});

module.exports = {
  createBookmark,
  allBookmark,
  deleteBookmark,
};
