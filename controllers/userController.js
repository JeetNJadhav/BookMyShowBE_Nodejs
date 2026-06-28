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

    const { password, ...userWithoutPassword } = user.toObject();

    const userData = {
      user: userWithoutPassword,
      token: token,
    };

    console.log("Token in readUser", token);

    return res.send({
      success: true,
      message: "Login sucessfull",
      data: userData,
    });
  } catch (error) {
    console.log("BE: readUser: ", error);
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.userId;
    console.log("CurrentUser BE ", userId);
    const user = await UserModel.findById(userId).select("-password");

    res.send({
      success: true,
      message: "You are Authenticated",
      data: user,
    });
  } catch (err) {
    res.send({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  createUser,
  readUser,
  getCurrentUser,
};
