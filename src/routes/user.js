const express = require("express");
const {userAuth} = require("../middlewares/auth");
const userRouter = express.Router();
const ConnectionRequest = require("../models/connectionRequest")

//Get all the pending connection request for the loggedIn user

userRouter.get("/user/requests", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;
    const connectionRequest = await ConnectionRequest.find({
      toUserId: loggedInUser._id,
      status: "interested"
    })
    res.json({message: "Data fetched successfully", data: connectionRequest})
  } catch (err) {
    res.status(400).send("Error" + err.message);
  }
});

module.exports = userRouter