const express = require("express");
const { userAuth } = require("../middlewares/auth");
const bcrypt = require("bcrypt")
const {
  validateEditProfileData,
  validateEditPassword,
  validateNewPassword,
} = require("../utils/validation");

const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (err) {
    res.status(400).send("Error" + err.message);
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    const isEditAllowed = validateEditProfileData(req);
    console.log(isEditAllowed);
    if (!isEditAllowed) {
      throw new Error("Invlaid edit request");
    }
    const loggenInUser = req.user;
    Object.keys(req.body).forEach((key) => (loggenInUser[key] = req.body[key]));
    await loggenInUser.save();
    res.json({
      message: `${loggenInUser.firstName}: your profile was updated successfully`,
      data: loggenInUser,
    });
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

profileRouter.patch("/profile/password", userAuth, async (req, res) => {
  try {
    const isPasswordEditAllowed = validateEditPassword(req);
    const isPasswordValid = validateNewPassword(req);
    const loggenInUser = req.user;
    if (!isPasswordEditAllowed) {
      throw new Error("Password edit is not allowed");
    }
    if (!isPasswordValid) {
      throw new Error("both password do not match");
    }
    const passwordHash = await bcrypt.hash(req.body.newPassword, 10);
    loggenInUser.password = passwordHash;
    await loggenInUser.save();
    res.send(loggenInUser);
  } catch (err) {
    res.status(400).send("Error" + err.message);
  }
});

module.exports = profileRouter;
