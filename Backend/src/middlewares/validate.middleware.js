const validate = (type) => {
  return (req, res, next) => {
    switch (type) {
      case "register": {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
          return res.status(400).json({
            success: false,
            message: "name, email and password are required",
          });
        }
        break;
      }

      case "login": {
        const { email, password } = req.body;
        if (!email || !password) {
          return res.status(400).json({
            success: false,
            message: "email and password are required",
          });
        }
        break;
      }

      default:
        break;
    }

    next();
  };
};

module.exports = validate;
