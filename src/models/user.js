const mongoose = require("mongoose");
const validator = require("validator")
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt")

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      index: true, // indexing for faster search
      minLength: 4,
    },
    lastName: {
      type: String,
    },
    emailId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate(value){
        if(!validator.isEmail(value)){
          throw new Error("Invalid email address" + value)
        }
      }
    },
    password: {
      type: String,
      required: true,
      validate(value){
        if(!validator.isStrongPassword(value)){
          throw new Error("not a strong password")
        }
      }
    },
    age: {
      type: Number,
      min: 18,
    },
    gender: {
      type: String,
      validate(value) {
        if (!["male", "female", "others"].includes(value)) {
          throw new Error("Gender data is not valid");
        }
      },
    },
    photoUrl: {
      type: String,
      validate(value){
        if(!validator.isURL(value)){
          throw new Error("Invalid url")
        }
      }
    },
    about: {
      type: String,
      default: "This is default about for the user",
    },
    skills: {
      type: [String],
    },
  },
  { timestamps: true }
);

userSchema.methods.getJwt = async function(){
  const user = this
  const token =await jwt.sign({ _id: user._id }, "DEV@Connect$25",{expiresIn: '7d'})
  return token
}

userSchema.methods.validatePassword = async function(inputPasswordByUser){
  const user = this
  const isPasswordValid = await bcrypt.compare(inputPasswordByUser, user.password);
  return isPasswordValid
}
module.exports = mongoose.model("User", userSchema);
