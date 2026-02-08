const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    //mongoose.Schema is a constructor function that creates a new schema object. A schema defines the structure of the documents in a collection, and it can also define validation rules and default values for the fields in the documents.
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true, //trim will remove any whitespace from the beginning and end of the string
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
  },
  { timestamps: true },
); //timestamps will automatically add createdAt and updatedAt fields to the documents in the collection, and it will automatically update the updatedAt field whenever a document is updated.

module.exports = mongoose.model("User", UserSchema);
