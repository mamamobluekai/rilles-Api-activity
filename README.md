# RESTful API Activity - Hotel Room Management API

## Best Practices Implementation

### **1. Environment Variables**
**Question:** Why use `.env` instead of putting settings in the code?

**Answer:** 
- Easy to change settings without touching code
- Keeps secret info safe
- Different settings for testing vs real use
- Professional way to build apps

### **2. Resource Naming** 
**Question:** Why use `/rooms` instead of `/room`?

**Answer:**
- `/rooms` = list of all rooms
- `/rooms/101` = one specific room
- Makes the API easy to understand
- This is how real APIs work

### **3. Status Codes**
**Question:** When use `201` vs `200`?

**Answer:**
- `200 OK` - When getting or updating data
- `201 Created` - When making something new

**Question:** Why send `404` instead of empty data?

**Answer:**
- `404` = The room doesn't exist
- Empty array = No rooms match your search
- They are different problems
- Makes it clear what went wrong

### **4. Error Handling**
- `400 Bad Request` - You didn't send the right info
- `404 Not Found` - That room doesn't exist
- Always send error message in same format

## Testing Screenshots

### GET /api/v1/rooms
![Get all rooms](./screenshots/get-all-rooms.png)

### GET /api/v1/rooms/101
![Get single room](./screenshots/get-single-room.png)