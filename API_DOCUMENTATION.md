# Noticeboard API Documentation

## Getting Started (For Beginners)

### 1. Download the Project
- Download or clone the project files to your computer or server.

### 2. Install Python
- Make sure you have Python 3.8 or newer installed.
- You can download Python from https://www.python.org/downloads/

### 3. Set Up a Virtual Environment (Recommended)
- Open a terminal/command prompt in the project folder.
- Run:
  ```sh
  python -m venv venv
  ```
- Activate the virtual environment:
  - On Windows:
    ```sh
    venv\Scripts\activate
    ```
  - On Mac/Linux:
    ```sh
    source venv/bin/activate
    ```

### 4. Install Project Dependencies
- Run:
  ```sh
  pip install -r requirements.txt
  ```

### 5. Set Up the Database
- Run:
  ```sh
  python manage.py migrate
  ```

### 6. Create an Admin User (Superuser)
- Run:
  ```sh
  python manage.py createsuperuser
  ```
- Follow the prompts to set a username and password.

### 7. Run the Server (Development)
- Run:
  ```sh
  python manage.py runserver
  ```
- Open your browser and go to:
  - API: http://127.0.0.1:8000/api/
  - Token generator: http://127.0.0.1:8000/generate-api

### 8. Collect Static Files (For Production)
- Run:
  ```sh
  python manage.py collectstatic
  ```
- Your static files will be in the `staticfiles/` folder. Media uploads go to `mediafiles/`.
- On your web host (e.g., cPanel), make sure `/static/` and `/media/` URLs point to these folders.

### 9. Deploy to Production
- Set `DEBUG = False` in `settings.py`.
- Set `ALLOWED_HOSTS` to your domain (e.g., 'api.noticeboard.co.zw').
- Use a real database (not SQLite) for production if possible.
- Make sure your web server serves static and media files as described above.
- **Your API will be accessible at:**
  - API: https://api.noticeboard.co.zw/api/
  - Token generator: https://api.noticeboard.co.zw/generate-api

---

## Accessing the API

- **Production API base URL:**
  - `https://api.noticeboard.co.zw/api/`
- **Production token generator:**
  - `https://api.noticeboard.co.zw/generate-api`
- **Example endpoint:**
  - List businesses: `https://api.noticeboard.co.zw/api/businesses/`
  - Obtain JWT token: `https://api.noticeboard.co.zw/api/token/`
  - Obtain permanent API token: `https://api.noticeboard.co.zw/api/api-token-auth/`

- **Local development base URL:**
  - `http://127.0.0.1:8000/api/`
  - Token generator: `http://127.0.0.1:8000/generate-api`

---

## Authentication

### 1. JWT (JSON Web Token)
- **Endpoints:**
  - `POST /api/token/` — Obtain access and refresh tokens
  - `POST /api/token/refresh/` — Refresh access token
- **How to use:**
  1. Obtain a token by posting your username and password to `/api/token/`.
  2. Use the returned `access` token in the `Authorization` header for all API requests:
     ```
     Authorization: Bearer <access_token>
     ```

### 2. Permanent API Token (Never Expires)
- **Endpoint:**
  - `POST /api/api-token-auth/` — Obtain a permanent API token
- **How to use:**
  1. Obtain a token by posting your username and password to `/api/api-token-auth/`.
  2. Use the returned `token` in the `Authorization` header for all API requests:
     ```
     Authorization: Token <token>
     ```
- **Note:** This token never expires unless deleted (via admin or code).

#### When to use which?
- **JWT:** For user login sessions in web/mobile apps (short-lived, refreshable).
- **Permanent Token:** For service-to-service, background jobs, or trusted apps that need uninterrupted access.

---

## API Endpoints
All endpoints are prefixed with `/api/`.

### Users
- `GET /api/users/` — List users
- `POST /api/users/` — Create user
- `GET /api/users/{id}/` — Retrieve user
- `PUT/PATCH /api/users/{id}/` — Update user
- `DELETE /api/users/{id}/` — Delete user

### Categories
- `GET /api/categories/` — List categories
- `POST /api/categories/` — Create category
- ... (standard CRUD for all models)

### Tags
- `GET /api/tags/` — List tags
- ...

### Businesses
- `GET /api/businesses/` — List businesses
- `POST /api/businesses/` — Create business
- `GET /api/businesses/{id}/` — Retrieve business
- ...

### Business Locations
- `GET /api/locations/` — List business locations
- ...

### Business Hours
- `GET /api/business-hours/` — List business hours
- ...

### Staff
- `GET /api/staff/` — List staff
- ...

### Business Media
- `GET /api/media/` — List business media
- ...

### Business Ratings
- `GET /api/business-ratings/` — List business ratings
- ...

### Staff Ratings
- `GET /api/staff-ratings/` — List staff ratings
- ...

### Ticket Types
- `GET /api/ticket-types/` — List ticket types
- ...

### Tickets
- `GET /api/tickets/` — List tickets
- ...

### Message Threads
- `GET /api/message-threads/` — List message threads
- ...

### Messages
- `GET /api/messages/` — List messages
- ...

### Favorite Businesses
- `GET /api/favorites/` — List favorite businesses
- ...

### Notifications
- `GET /api/notifications/` — List notifications
- ...

### Subscriptions
- `GET /api/subscriptions/` — List subscriptions
- ...

---

## Example Usage

### 1. Obtain a JWT Token
```bash
curl -X POST http://127.0.0.1:8000/api/token/ -d "username=YOUR_USERNAME&password=YOUR_PASSWORD"
```
Response:
```json
{
  "refresh": "...",
  "access": "..."
}
```

### 2. Obtain a Permanent API Token
```bash
curl -X POST http://127.0.0.1:8000/api/api-token-auth/ -d "username=YOUR_USERNAME&password=YOUR_PASSWORD"
```
Response:
```json
{
  "token": "..."
}
```

### 3. Use the Access Token
```bash
curl -H "Authorization: Bearer <access_token>" http://127.0.0.1:8000/api/businesses/
```

### 4. Use the Permanent API Token
```bash
curl -H "Authorization: Token <token>" http://127.0.0.1:8000/api/businesses/
```

### 5. Create a New Business
```bash
curl -X POST http://127.0.0.1:8000/api/businesses/ \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": 1,
    "name": "My Business",
    "description": "A great business.",
    "logo": null,
    "categories": [1],
    ...
  }'
```

---

## Notes
- All endpoints require a valid JWT access token or a permanent API token.
- No CSRF token is required.
- All endpoints support standard HTTP methods (GET, POST, PUT, PATCH, DELETE).
- For file uploads (e.g., images), use `multipart/form-data`.
- Pagination, filtering, and search are not enabled by default but can be added.
- The API is public in the sense that any client with a valid token can access it, but you control who can obtain tokens.

---

## Admin Panel
- Visit `/admin/` to manage all data via the Django admin interface (requires superuser login).
- You can also manage and delete permanent API tokens in the admin.

---

## Further Enhancements (Optional)
- Add filtering, search, and pagination.
- Add API documentation with Swagger/OpenAPI (drf-yasg or drf-spectacular).
- Add custom permissions for more granular access control.
- Add rate limiting/throttling for public endpoints.

---

## Contact
For questions or support, contact the API maintainer. 

---

## API Models, Fields, and Example Payloads

Below are the main models (tables) in the API, their fields, relationships, and example JSON payloads for creating and retrieving objects.

### BusinessLocation
- **Fields:**
  - id (int, auto)
  - business (int, Business id, required)
  - address (string, required)
  - city (string, required)
  - state (string, required)
  - country (string, required)
  - postal_code (string, required)
  - latitude (decimal, optional)
  - longitude (decimal, optional)
  - is_primary (bool, optional)
- **Relationships:**
  - business: ForeignKey to Business
- **Example GET:**
```json
{
  "id": 1,
  "business": 1,
  "address": "123 Main St",
  "city": "Harare",
  "state": "Harare",
  "country": "Zimbabwe",
  "postal_code": "0000",
  "latitude": -17.8252,
  "longitude": 31.0335,
  "is_primary": true
}
```
- **Example POST:**
```json
{
  "business": 1,
  "address": "123 Main St",
  "city": "Harare",
  "state": "Harare",
  "country": "Zimbabwe",
  "postal_code": "0000"
}
```

### BusinessHours
- **Fields:**
  - id (int, auto)
  - business (int, Business id, required)
  - day (int, 0=Monday, ..., 6=Sunday, required)
  - opening_time (string, required, format: HH:MM:SS)
  - closing_time (string, required, format: HH:MM:SS)
  - is_closed (bool, optional)
- **Relationships:**
  - business: ForeignKey to Business
- **Example GET:**
```json
{
  "id": 1,
  "business": 1,
  "day": 0,
  "opening_time": "08:00:00",
  "closing_time": "17:00:00",
  "is_closed": false
}
```
- **Example POST:**
```json
{
  "business": 1,
  "day": 0,
  "opening_time": "08:00:00",
  "closing_time": "17:00:00"
}
```

### Staff
- **Fields:**
  - id (int, auto)
  - user (int, User id, required)
  - business (int, Business id, required)
  - position (string, required)
  - is_active (bool, optional)
  - joined_date (date, optional)
  - permissions (object, optional)
- **Relationships:**
  - user: OneToOne to User
  - business: ForeignKey to Business
- **Example GET:**
```json
{
  "id": 1,
  "user": 2,
  "business": 1,
  "position": "Manager",
  "is_active": true,
  "joined_date": "2025-07-17",
  "permissions": {"can_edit": true}
}
```
- **Example POST:**
```json
{
  "user": 2,
  "business": 1,
  "position": "Manager"
}
```

### BusinessMedia
- **Fields:**
  - id (int, auto)
  - business (int, Business id, required)
  - media_type (string: 'image' or 'video', required)
  - file (file URL, required)
  - caption (string, optional)
  - is_featured (bool, optional)
  - created_at (datetime)
- **Relationships:**
  - business: ForeignKey to Business
- **Example GET:**
```json
{
  "id": 1,
  "business": 1,
  "media_type": "image",
  "file": "/media/business_media/photo.jpg",
  "caption": "Front view",
  "is_featured": true,
  "created_at": "2025-07-17T10:00:00Z"
}
```
- **Example POST:**
```json
{
  "business": 1,
  "media_type": "image",
  "file": null
}
```

### BusinessRating
- **Fields:**
  - id (int, auto)
  - business (int, Business id, required)
  - user (int, User id, required)
  - rating (int, 1-5, required)
  - review (string, optional)
  - reply (string, optional)
  - helpful_count (int)
  - created_at (datetime)
  - updated_at (datetime)
- **Relationships:**
  - business: ForeignKey to Business
  - user: ForeignKey to User
- **Example GET:**
```json
{
  "id": 1,
  "business": 1,
  "user": 2,
  "rating": 5,
  "review": "Great!",
  "reply": "Thank you!",
  "helpful_count": 3,
  "created_at": "2025-07-17T10:00:00Z",
  "updated_at": "2025-07-17T10:00:00Z"
}
```
- **Example POST:**
```json
{
  "business": 1,
  "user": 2,
  "rating": 5,
  "review": "Great!"
}
```

### StaffRating
- **Fields:**
  - id (int, auto)
  - staff (int, Staff id, required)
  - user (int, User id, required)
  - rating (int, 1-5, required)
  - review (string, optional)
  - created_at (datetime)
- **Relationships:**
  - staff: ForeignKey to Staff
  - user: ForeignKey to User
- **Example GET:**
```json
{
  "id": 1,
  "staff": 1,
  "user": 2,
  "rating": 4,
  "review": "Very helpful",
  "created_at": "2025-07-17T10:00:00Z"
}
```
- **Example POST:**
```json
{
  "staff": 1,
  "user": 2,
  "rating": 4
}
```

### TicketType
- **Fields:**
  - id (int, auto)
  - business (int, Business id, required)
  - name (string, required)
  - description (string, optional)
  - price (decimal, required)
  - quantity_available (int, required)
  - start_sale_date (datetime, required)
  - end_sale_date (datetime, required)
  - is_active (bool, optional)
  - created_at (datetime)
- **Relationships:**
  - business: ForeignKey to Business
- **Example GET:**
```json
{
  "id": 1,
  "business": 1,
  "name": "VIP",
  "description": "VIP ticket",
  "price": "100.00",
  "quantity_available": 50,
  "start_sale_date": "2025-07-01T00:00:00Z",
  "end_sale_date": "2025-07-31T23:59:59Z",
  "is_active": true,
  "created_at": "2025-07-17T10:00:00Z"
}
```
- **Example POST:**
```json
{
  "business": 1,
  "name": "VIP",
  "price": "100.00",
  "quantity_available": 50,
  "start_sale_date": "2025-07-01T00:00:00Z",
  "end_sale_date": "2025-07-31T23:59:59Z"
}
```

### Ticket
- **Fields:**
  - id (int, auto)
  - ticket_type (int, TicketType id, required)
  - user (int, User id, required)
  - staff (int, Staff id, optional)
  - purchase_date (datetime)
  - status (string: 'valid', 'used', 'cancelled', 'refunded')
  - transaction_id (string, optional)
  - qr_code (image URL, optional)
  - used_at (datetime, optional)
  - barcode (string, optional)
- **Relationships:**
  - ticket_type: ForeignKey to TicketType
  - user: ForeignKey to User
  - staff: ForeignKey to Staff (nullable)
- **Example GET:**
```json
{
  "id": 1,
  "ticket_type": 1,
  "user": 2,
  "staff": null,
  "purchase_date": "2025-07-17T10:00:00Z",
  "status": "valid",
  "transaction_id": "TX12345",
  "qr_code": null,
  "used_at": null,
  "barcode": null
}
```
- **Example POST:**
```json
{
  "ticket_type": 1,
  "user": 2
}
```

### MessageThread
- **Fields:**
  - id (int, auto)
  - created_at (datetime)
  - subject (string, optional)
- **Example GET:**
```json
{
  "id": 1,
  "created_at": "2025-07-17T10:00:00Z",
  "subject": "Support"
}
```
- **Example POST:**
```json
{
  "subject": "Support"
}
```

### Message
- **Fields:**
  - id (int, auto)
  - sender (int, User id, required)
  - recipient (int, User id, required)
  - business (int, Business id, optional)
  - subject (string, required)
  - body (string, required)
  - is_read (bool, optional)
  - created_at (datetime)
  - attachment (file URL, optional)
  - thread (int, MessageThread id, optional)
- **Relationships:**
  - sender: ForeignKey to User
  - recipient: ForeignKey to User
  - business: ForeignKey to Business (nullable)
  - thread: ForeignKey to MessageThread (nullable)
- **Example GET:**
```json
{
  "id": 1,
  "sender": 2,
  "recipient": 3,
  "business": 1,
  "subject": "Hello",
  "body": "How can I help you?",
  "is_read": false,
  "created_at": "2025-07-17T10:00:00Z",
  "attachment": null,
  "thread": 1
}
```
- **Example POST:**
```json
{
  "sender": 2,
  "recipient": 3,
  "subject": "Hello",
  "body": "How can I help you?"
}
```

### FavoriteBusiness
- **Fields:**
  - id (int, auto)
  - user (int, User id, required)
  - business (int, Business id, required)
  - created_at (datetime)
- **Relationships:**
  - user: ForeignKey to User
  - business: ForeignKey to Business
- **Example GET:**
```json
{
  "id": 1,
  "user": 2,
  "business": 1,
  "created_at": "2025-07-17T10:00:00Z"
}
```
- **Example POST:**
```json
{
  "user": 2,
  "business": 1
}
```

### Notification
- **Fields:**
  - id (int, auto)
  - user (int, User id, required)
  - notification_type (string: 'new_listing', 'message', 'rating', 'ticket', 'system')
  - title (string, required)
  - message (string, required)
  - is_read (bool, optional)
  - related_id (int, optional)
  - created_at (datetime)
  - sent_at (datetime)
  - read_at (datetime, optional)
- **Relationships:**
  - user: ForeignKey to User
- **Example GET:**
```json
{
  "id": 1,
  "user": 2,
  "notification_type": "message",
  "title": "New Message",
  "message": "You have a new message.",
  "is_read": false,
  "related_id": 5,
  "created_at": "2025-07-17T10:00:00Z",
  "sent_at": "2025-07-17T10:00:00Z",
  "read_at": null
}
```
- **Example POST:**
```json
{
  "user": 2,
  "notification_type": "message",
  "title": "New Message",
  "message": "You have a new message."
}
```

### Subscription
- **Fields:**
  - id (int, auto)
  - user (int, User id, required)
  - category (int, Category id, optional)
  - business (int, Business id, optional)
  - created_at (datetime)
- **Relationships:**
  - user: ForeignKey to User
  - category: ForeignKey to Category (nullable)
  - business: ForeignKey to Business (nullable)
- **Example GET:**
```json
{
  "id": 1,
  "user": 2,
  "category": 1,
  "business": null,
  "created_at": "2025-07-17T10:00:00Z"
}
```
- **Example POST:**
```json
{
  "user": 2,
  "category": 1
}
```

---

# All endpoints accept and return JSON in this format. For file uploads, use multipart/form-data. 