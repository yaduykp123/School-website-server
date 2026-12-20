const jwt = require('jsonwebtoken');

function protectAdmin(req, res, next) {
  const token = req.cookies?.accessToken;

  if (!token) {
    return res.status(401).json({ message: 'Login required to access this resource.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Access token expired or invalid.' });
  }
}

module.exports = protectAdmin;
