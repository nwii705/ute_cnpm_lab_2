/**
 * User Routes - Tầng Routing
 * Định nghĩa các endpoints cho user
 */

const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const { authenticateToken } = require('../middlewares/authMiddleware');
const { editProfileLimiter } = require('../middlewares/rateLimitMiddleware');

/**
 * GET /api/users/:id
 * Lấy thông tin profile của user
 * Được bảo vệ bởi JWT authentication
 */
router.get(
  '/:id',
  authenticateToken,
  UserController.getProfile
);

/**
 * PUT /api/users/:id/profile
 * Cập nhật thông tin profile của user
 * Được bảo vệ bởi:
 * - JWT authentication
 * - Rate limiting (10 requests per 15 minutes)
 * - Input validation (Joi)
 */
router.put(
  '/:id/profile',
  authenticateToken,
  editProfileLimiter,
  UserController.editProfile
);

/**
 * PATCH /api/users/:id/profile
 * Cập nhật một phần thông tin profile của user
 * (Tương tự PUT nhưng theo semantics của PATCH)
 */
router.patch(
  '/:id/profile',
  authenticateToken,
  editProfileLimiter,
  UserController.editProfile
);

module.exports = router;
