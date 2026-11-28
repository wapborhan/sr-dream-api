const asyncWrapper = require("../../middlewares/async");
const HostelUser = require("../../models/srhostel/HostelUser");

const createPaymentIntent = asyncWrapper(async (req, res) => {
  const { subscription } = req.body;

  if (typeof subscription !== "number") {
    return res.status(400).json({
      success: false,
      message: "Subscription amount must be a number.",
    });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(500).json({
      success: false,
      message: "STRIPE_SECRET_KEY is not configured.",
    });
  }

  let stripe;
  try {
    stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Stripe package is not installed.",
    });
  }

  const amount = parseInt(subscription * 100, 10);
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: "usd",
    payment_method_types: ["card"],
  });

  res.status(200).json({
    clientSecret: paymentIntent.client_secret,
  });
});

const addPayment = asyncWrapper(async (req, res) => {
  const { email, subscription } = req.body;

  if (!email || !subscription) {
    return res
      .status(400)
      .json({ message: "Email and subscription are required." });
  }

  const updatedUser = await HostelUser.findOneAndUpdate(
    { email },
    { subscription },
    { new: true },
  );

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found." });
  }

  res.status(200).json(updatedUser);
});

module.exports = {
  createPaymentIntent,
  addPayment,
};
