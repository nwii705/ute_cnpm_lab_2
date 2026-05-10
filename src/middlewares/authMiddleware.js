const jwt = require('jsonwebtoken');

// JWT Secret Key (should be in environment variables in production)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

/**
 * Middleware để kiểm tra JWT Token từ Authorization header
 * Format: Authorization: Bearer <token>
 */
const authenticateToken = (req, res, next) => {
  try {
    // Lấy token từ Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // "Bearer TOKEN"

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token is required',
        error: 'Authorization header missing or invalid format',
      });
    }

    // Xác minh token
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.status(403).json({
          success: false,
          message: 'Invalid or expired token',
          error: err.message,
        });
      }

      // Gắn thông tin user vào request object
      req.user = user;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Authentication error',
      error: error.message,
    });
  }
};

/**
 * Hàm tạo JWT Token (sử dụng để test)
 */
const generateToken = (userId, email) => {
  const payload = {
    id: userId,
    email: email,
  };

  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: '24h',
  });

  return token;
};

module.exports = {
  authenticateToken,
  generateToken,
};
