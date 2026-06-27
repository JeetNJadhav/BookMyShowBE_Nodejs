const UserModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const createUser = async (req, res) => {
  try {
    const userExists = await UserModel.findOne({ email: req.body.email });

    if (userExists) {
      return res.send({
        success: false,
        message: "User already exists.",
      });
    }

    const newUser = new UserModel(req.body);
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);
    newUser.password = hashedPassword;
    await newUser.save();
    res.send({
      success: true,
      message: "Registration Successful, Please login",
    });
  } catch (error) {
    console.log("Registration error: ", error);
    res.send({
      success: false,
      message: "An error occured, Please try again later.",
    });
  }
};

const readUser = async (req, res) => {
  try {
    const user = await UserModel.findOne({
      email: req.body.email,
    });

    if (!user) {
      return res.send({
        success: false,
        message: "User does not exist, Please register",
      });
    }

    const passwordMatch = bcrypt.compare(req.body.password, user.password);
    if (!passwordMatch) {
      return res.send({
        success: false,
        message: "Incorrect Password",
      });
    }

    // jwt remaining
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });
    console.log("BE: Token", token);

    return res.send({
      success: true,
      message: "Login sucessfull",
      data: token,
    });
  } catch (error) {
    console.log("BE: readUser: ", error);
  }
};

module.exports = {
  createUser,
  readUser,
};
