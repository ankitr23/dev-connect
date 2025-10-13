const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://ankit_db_user:z3HBSTaNxjxyqE6j@ankitmongodb.0xrfpmy.mongodb.net/devConnect"
  );
};

module.exports =connectDB