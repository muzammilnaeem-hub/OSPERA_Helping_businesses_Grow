# OSPERA API Quick Reference Guide

## Base URL
```
http://localhost:5000
```

---

## Authentication Endpoints

### 1. User Signup
**Endpoint:** `POST /api/auth/signup`  
**Authentication:** Not required

**Request Body:**
```json
{
  "role": "supplier",           // Required: "supplier", "consumer", "investor", or "admin"
  "email": "user@example.com",  // Required: Unique email
  "password": "SecurePass123",  // Required: User password
  "businessName": "ABC Corp",   // Optional: For suppliers
  "authorizedPerson": "John",   // Optional
  "location": "Karachi",        // Optional
  "contact": "03001234567",     // Optional
  "username": "johndoe"         // Optional
}
```

**Success Response (200):**
```json
{
  "msg": "Signup submitted",
  "userId": "69124e475dbfa11680d800da"
}
```

**Error Responses:**
- `400` - Missing required fields
- `400` - User already exists
- `500` - Server error

---

### 2. User Login
**Endpoint:** `POST /api/auth/login`  
**Authentication:** Not required

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Success Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "supplier",
  "name": "John Doe"
}
```

**Error Responses:**
- `400` - Enter credentials (missing email/password)
- `400` - Invalid credentials (wrong email/password)
- `403` - Account not approved by admin yet
- `500` - Server error

---

## Admin Endpoints

### 3. Get Pending Users
**Endpoint:** `GET /api/admin/pending`  
**Authentication:** Required (Admin only)

**Headers:**
```
x-auth-token: <JWT_TOKEN>
```

**Success Response (200):**
```json
[
  {
    "_id": "69124e485dbfa11680d800dd",
    "role": "supplier",
    "email": "supplier@example.com",
    "businessName": "Test Business",
    "authorizedPerson": "John Doe",
    "location": "Karachi",
    "contact": "03001234567",
    "status": "pending",
    "createdAt": "2025-11-10T12:00:00.000Z"
  }
]
```

**Error Responses:**
- `401` - No token, authorization denied
- `401` - Token is not valid
- `403` - Forbidden (not admin)
- `500` - Server error

---

### 4. Approve User
**Endpoint:** `POST /api/admin/approve/:id`  
**Authentication:** Required (Admin only)

**Headers:**
```
x-auth-token: <JWT_TOKEN>
```

**URL Parameters:**
- `id` - User ID to approve

**Success Response (200):**
```json
{
  "msg": "User approved"
}
```

**Error Responses:**
- `401` - No token, authorization denied
- `401` - Token is not valid
- `403` - Forbidden (not admin)
- `404` - User not found
- `500` - Server error

---

### 5. Reject User
**Endpoint:** `POST /api/admin/reject/:id`  
**Authentication:** Required (Admin only)

**Headers:**
```
x-auth-token: <JWT_TOKEN>
```

**URL Parameters:**
- `id` - User ID to reject

**Success Response (200):**
```json
{
  "msg": "User rejected"
}
```

**Error Responses:**
- `401` - No token, authorization denied
- `401` - Token is not valid
- `403` - Forbidden (not admin)
- `404` - User not found
- `500` - Server error

---

## User Roles

| Role | Description | Auto-Approved |
|------|-------------|---------------|
| `supplier` | Business supplier | No (pending) |
| `consumer` | Business consumer | No (pending) |
| `investor` | Investor | No (pending) |
| `admin` | System administrator | Yes (approved) |

---

## User Status

| Status | Description |
|--------|-------------|
| `pending` | Awaiting admin approval |
| `approved` | Can login and use system |
| `rejected` | Cannot login |

---

## Example Usage (JavaScript/Axios)

### Signup
```javascript
const axios = require('axios');

const signup = async () => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/signup', {
      role: 'supplier',
      email: 'supplier@example.com',
      password: 'SecurePass123',
      businessName: 'ABC Corporation',
      authorizedPerson: 'John Doe',
      location: 'Karachi',
      contact: '03001234567'
    });
    
    console.log('Signup successful:', response.data);
  } catch (error) {
    console.error('Signup failed:', error.response.data);
  }
};
```

### Login
```javascript
const login = async () => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'supplier@example.com',
      password: 'SecurePass123'
    });
    
    const { token, role, name } = response.data;
    console.log('Login successful:', { token, role, name });
    
    // Store token for future requests
    localStorage.setItem('token', token);
  } catch (error) {
    console.error('Login failed:', error.response.data);
  }
};
```

### Get Pending Users (Admin)
```javascript
const getPendingUsers = async () => {
  try {
    const token = localStorage.getItem('token');
    
    const response = await axios.get('http://localhost:5000/api/admin/pending', {
      headers: {
        'x-auth-token': token
      }
    });
    
    console.log('Pending users:', response.data);
  } catch (error) {
    console.error('Failed to get pending users:', error.response.data);
  }
};
```

### Approve User (Admin)
```javascript
const approveUser = async (userId) => {
  try {
    const token = localStorage.getItem('token');
    
    const response = await axios.post(
      `http://localhost:5000/api/admin/approve/${userId}`,
      {},
      {
        headers: {
          'x-auth-token': token
        }
      }
    );
    
    console.log('User approved:', response.data);
  } catch (error) {
    console.error('Failed to approve user:', error.response.data);
  }
};
```

---

## Example Usage (Flutter/Dart)

### Signup
```dart
import 'package:http/http.dart' as http;
import 'dart:convert';

Future<void> signup() async {
  final url = Uri.parse('http://localhost:5000/api/auth/signup');
  
  final response = await http.post(
    url,
    headers: {'Content-Type': 'application/json'},
    body: jsonEncode({
      'role': 'supplier',
      'email': 'supplier@example.com',
      'password': 'SecurePass123',
      'businessName': 'ABC Corporation',
      'authorizedPerson': 'John Doe',
      'location': 'Karachi',
      'contact': '03001234567',
    }),
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    print('Signup successful: ${data['msg']}');
  } else {
    print('Signup failed: ${response.body}');
  }
}
```

### Login
```dart
Future<Map<String, dynamic>?> login(String email, String password) async {
  final url = Uri.parse('http://localhost:5000/api/auth/login');
  
  final response = await http.post(
    url,
    headers: {'Content-Type': 'application/json'},
    body: jsonEncode({
      'email': email,
      'password': password,
    }),
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    // Store token in secure storage
    return data;
  } else {
    print('Login failed: ${response.body}');
    return null;
  }
}
```

### Get Pending Users (Admin)
```dart
Future<List<dynamic>?> getPendingUsers(String token) async {
  final url = Uri.parse('http://localhost:5000/api/admin/pending');
  
  final response = await http.get(
    url,
    headers: {
      'Content-Type': 'application/json',
      'x-auth-token': token,
    },
  );
  
  if (response.statusCode == 200) {
    return jsonDecode(response.body);
  } else {
    print('Failed to get pending users: ${response.body}');
    return null;
  }
}
```

### Approve User (Admin)
```dart
Future<bool> approveUser(String userId, String token) async {
  final url = Uri.parse('http://localhost:5000/api/admin/approve/$userId');
  
  final response = await http.post(
    url,
    headers: {
      'Content-Type': 'application/json',
      'x-auth-token': token,
    },
  );
  
  if (response.statusCode == 200) {
    print('User approved successfully');
    return true;
  } else {
    print('Failed to approve user: ${response.body}');
    return false;
  }
}
```

---

## Testing with cURL (PowerShell)

### Signup
```powershell
curl http://localhost:5000/api/auth/signup `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"role":"supplier","email":"test@example.com","password":"Test123!","businessName":"Test Corp"}'
```

### Login
```powershell
curl http://localhost:5000/api/auth/login `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"test@example.com","password":"Test123!"}'
```

### Get Pending Users
```powershell
curl http://localhost:5000/api/admin/pending `
  -Method GET `
  -Headers @{"x-auth-token"="YOUR_TOKEN_HERE"}
```

### Approve User
```powershell
curl http://localhost:5000/api/admin/approve/USER_ID_HERE `
  -Method POST `
  -Headers @{"x-auth-token"="YOUR_TOKEN_HERE"}
```

---

## Common HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (missing/invalid token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Notes

1. **Token Expiration:** JWT tokens expire after 12 hours
2. **Password Security:** Passwords are hashed using bcrypt
3. **Admin Auto-Approval:** Admin users are automatically approved upon signup
4. **Pending Users:** Non-admin users must be approved by an admin before they can login
5. **CORS:** Configured for Flutter Web (localhost:5555) and backend (localhost:5000)

---

## Support

For issues or questions, refer to:
- Full API Test Report: `API_TEST_REPORT.md`
- Test Suite: `test-apis.js`
- Server Code: `server.js`

