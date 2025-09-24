import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength:4, maxlength: 20},
  email: {type: String, required: true, unique:true, minlength:8, maxlength: 50, match:/.+\@.+\..+/ },
  password: {type: String, required: true, minlength:4, maxlength: 60 }
});

export const UserModel = mongoose.model("User", UserSchema);
