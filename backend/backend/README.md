# Node.js + Express Backend API Documentation

## `/users/register` Endpoint

### Description
The `/users/register` endpoint allows new users to register by providing their personal details. Upon successful registration, a JSON Web Token (JWT) is returned for authentication purposes.

---

### HTTP Method and Endpoint URL
**POST**  
`http://localhost:3000/users/register`

---

### Required Request Headers
| Header Name       | Description                  | Example Value            |
|-------------------|------------------------------|--------------------------|
| `Content-Type`    | Specifies the request format | `application/json`       |

---

### Required Request Body
The request body must be in JSON format and include the following fields:

```json
{
    "firstname": "John",
    "lastname": "Doe",
    "email": "john.doe@example.com",
    "password": "securePassword123"
}
```

---

### Field-wise Explanation of Required Data
| Field Name | Type     | Description                     |
|------------|----------|---------------------------------|
| `firstname`| `string` | The first name of the user.    |
| `lastname` | `string` | The last name of the user.     |
| `email`    | `string` | The user's email address.      |
| `password` | `string` | The user's account password.   |

---

### Validation Rules
- **`firstname`**: Must be a non-empty string with a maximum length of 50 characters.
- **`lastname`**: Must be a non-empty string with a maximum length of 50 characters.
- **`email`**: Must be a valid email address format.
- **`password`**: Must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.

---

### Success Response
**Status Code**: `201 Created`  
**Example JSON**:

```json
{
    "message": "User registered successfully",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Error Responses
#### 400 Bad Request
Occurs when validation fails or required fields are missing.  
**Example JSON**:

```json
{
    "error": "Invalid input data"
}
```

#### 500 Internal Server Error
Occurs when there is an unexpected server-side issue.  
**Example JSON**:

```json
{
    "error": "An unexpected error occurred"
}
```

---

### Security Notes
- **Password Hashing**: User passwords are hashed using `bcrypt` before being stored in the database to ensure security.
- **JWT Token**: A JWT token is generated and returned upon successful registration. This token should be used for subsequent authenticated requests.
- **Sensitive Data**: The password is never included in the response payload.
