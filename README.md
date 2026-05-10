# Edit Profile API - 3-Tier Architecture

Một ứng dụng RESTful API được xây dựng bằng **Express.js** theo mô hình **3-tier architecture** cho chức năng **Edit Profile**.

## 📋 Yêu Cầu Kỹ Thuật

✅ **JWT Authentication** - Xác thực bằng Bearer Token  
✅ **Input Validation** - Sử dụng Joi schema  
✅ **Rate Limiting** - Bảo vệ API khỏi spam  
✅ **3-Tier Architecture** - Router → Controller → Service  
✅ **Error Handling** - Xử lý lỗi toàn cục  
✅ **Response Handler** - Định dạng response consistent  

## 🏗️ Kiến Trúc Dự Án

```
CNPM_lab2/
├── src/
│   ├── routes/              # Tầng Routing
│   │   └── userRoutes.js
│   ├── controllers/         # Tầng Controller (Presentation Logic)
│   │   └── userController.js
│   ├── services/            # Tầng Service (Business Logic)
│   │   └── userService.js
│   ├── middlewares/         # Middleware (Auth, Rate Limiting)
│   │   ├── authMiddleware.js
│   │   └── rateLimitMiddleware.js
│   ├── validators/          # Input Validation
│   │   └── editProfileValidator.js
│   └── utils/               # Utility Functions
│       ├── responseHandler.js
│       └── errorHandler.js
├── postman/                 # Postman Collection
│   └── EditProfile.postman_collection.json
├── package.json
├── server.js               # Entry Point
├── .env.example            # Environment Variables Template
├── README.md
└── GIT_COMMANDS.md        # Git Commands Guide
```

## 🚀 Cách Thực Hiện

### 1. Cài Đặt Dependencies
```bash
npm install
```

### 2. Tạo .env File
```bash
cp .env.example .env
```

Sửa `.env`:
```
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key-change-in-production
```

### 3. Chạy Server
```bash
npm start       # Production
npm run dev     # Development (với nodemon)
```

Server sẽ chạy tại: `http://localhost:3000`

## 📡 API Endpoints

### Get User Profile
```
GET /api/users/:id
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "0123456789",
    "address": "123 Main St",
    "city": "New York",
    "country": "USA",
    "bio": "A software developer",
    "avatar": "https://example.com/avatar.jpg",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Update User Profile (PUT)
```
PUT /api/users/:id/profile
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "firstName": "Jonathan",
  "lastName": "Doe",
  "phone": "0987654321",
  "address": "456 Oak Ave",
  "city": "San Francisco",
  "country": "USA",
  "bio": "Senior Developer",
  "avatar": "https://example.com/new-avatar.jpg"
}
```

### Update User Profile (PATCH)
```
PATCH /api/users/:id/profile
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body (Partial Update):**
```json
{
  "phone": "0111222333",
  "city": "Boston"
}
```

## 🔐 Authentication

API sử dụng **JWT Bearer Token** authentication.

**Format Request:**
```
Authorization: Bearer <your_jwt_token>
```

**Sample Token (for testing):**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ1c2VyMUBleGFtcGxlLmNvbSIsImlhdCI6MTcwNDExMTAwMCwiZXhwIjoxNzA0MTk3NDAwfQ.8Z7FhJkL9xK3mQ2pN5bV1xW2yC3dE4fG5hI6jK7lM8n
```

## ⏱️ Rate Limiting

API được bảo vệ bằng Rate Limiting:
- **Limit:** 10 requests per 15 minutes
- **Per:** User ID (nếu authenticated) hoặc IP Address
- **Response:** 429 Too Many Requests

## ✅ Input Validation

Sử dụng **Joi** schema để validate input:

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| firstName | string | ❌ | Min 2, Max 50 chars |
| lastName | string | ❌ | Min 2, Max 50 chars |
| email | string | ❌ | Valid email format |
| phone | string | ❌ | 10-15 digits |
| address | string | ❌ | Max 200 chars |
| city | string | ❌ | Max 50 chars |
| country | string | ❌ | Max 50 chars |
| bio | string | ❌ | Max 500 chars |
| avatar | string | ❌ | Valid URI |

**Validation Error Response:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "field": "phone",
      "message": "Phone number must be 10-15 digits"
    }
  ]
}
```

## 🧪 Testing với Postman

1. **Import Postman Collection:**
   - Mở Postman
   - Click `Import`
   - Chọn file `postman/EditProfile.postman_collection.json`

2. **Set Environment Variables:**
   - Set `base_url`: `http://localhost:3000`
   - Set `jwt_token`: (Sử dụng sample token hoặc generate của bạn)

3. **Test Requests:**
   - Generate JWT Token
   - Get User Profile
   - Update Profile (PUT)
   - Update Profile (PATCH)
   - Test Cases (Invalid token, missing auth, validation errors)

## 📝 Error Handling

API trả về structured error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**HTTP Status Codes:**
- `200` - OK
- `400` - Bad Request
- `401` - Unauthorized (Missing/Invalid Token)
- `403` - Forbidden (Invalid Token)
- `404` - Not Found
- `422` - Validation Error
- `429` - Too Many Requests (Rate Limited)
- `500` - Internal Server Error

## 🔄 Git Commands

Xem file `GIT_COMMANDS.md` để biết các lệnh git commit theo Conventional Commits standard.

## 📚 Công Nghệ Sử Dụng

- **Express.js** - Web framework
- **Joi** - Input validation
- **jsonwebtoken** - JWT authentication
- **express-rate-limit** - Rate limiting
- **dotenv** - Environment variables
- **Node.js** - Runtime

## 👨‍💻 Tác Giả

Được tạo bởi Backend Developer - CNPM Lab 2

## 📄 License

MIT License

---

## 🆘 Troubleshooting

### Port already in use
```bash
# Change PORT in .env atau use:
PORT=3001 npm start
```

### JWT Token expired
Sử dụng sample token trong Postman hoặc generate token mới

### Rate limiting error
Chờ 15 phút hoặc restart server

---

**Happy Coding! 🚀**
