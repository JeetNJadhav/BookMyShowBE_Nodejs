const jwt = require("jsonwebtoken");

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).send({
        success: false,
        message: "Authorization token missing",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    req.user = {
      userId: decoded.userId,
    };

    console.log("middleware");

    next();
  } catch (error) {
    console.log("BE: Auth Middleware error", error);
    return res.status(401).send({ success: false, message: "Token Invalid" });
  }
}

module.exports = {
  authMiddleware,
};
