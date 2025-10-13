const validator = require("validator");

const validateEditProfileData = (req) => {
  const allowedEditFields = [
    "firstname",
    "lastname",
    "emailId",
    "photoUrl",
    "gender",
    "age",
    "about",
    "skills",
  ];
  const isEditAllowed = Object.keys(req.body).every((field) =>
    allowedEditFields.includes(field)
  );

  return isEditAllowed;
};

const validateEditPassword = (req) => {
  const allowedEditFields = ["newPassword", "confirmNewPassword"];
  const isPasswordEditAllowed = Object.keys(req.body).every((field) =>
    allowedEditFields.includes(field)
  );
  return isPasswordEditAllowed;
};
const validateNewPassword = (req) => {
  const { newPassword, confirmNewPassword } = req.body;
  isPasswordValid = newPassword === confirmNewPassword;
  return isPasswordValid;
};

module.exports = { validateEditProfileData, validateEditPassword, validateNewPassword };
