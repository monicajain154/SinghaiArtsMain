# Admin Panel Guide - Singhai Arts

## Accessing the Admin Panel

1. Navigate to `/admin/login` in your browser
2. Login credentials:
   - **Username:** `admin`
   - **Password:** `admin123`

**⚠️ Important:** Change these credentials in production! Update the `AdminContext.jsx` file to use secure authentication.

## Admin Features

### 1. Dashboard (`/admin`)
- Overview of key statistics
- Quick actions to add products, view orders, and enquiries
- Real-time counts of products, orders, and pending items

### 2. Product Management (`/admin/products`)
- **Add Products:** Click "Add New Product" button
- **Edit Products:** Click "Edit" on any product
- **Delete Products:** Click "Delete" on any product
- Fields:
  - Product Name (required)
  - Category (required)
  - Price (required)
  - Original Price (optional, for discounts)
  - Discount % (optional)
  - Image URL
  - Description
  - Mark as New checkbox
  - In Stock checkbox

### 3. Order Management (`/admin/orders`)
- View all customer orders
- Update order status:
  - Pending
  - Confirmed
  - Shipped
  - Delivered
  - Cancelled
- View customer details, delivery address, and order items

### 4. Enquiry Management (`/admin/enquiries`)
- View all customer enquiries
- Mark enquiries as resolved
- Delete enquiries
- See enquiry type, customer contact info, and message

### 5. Category Management (`/admin/categories`)
- Add new product categories
- Edit existing categories
- Delete categories
- Categories automatically generate slugs for URLs

### 6. Blog Management (`/admin/blog`)
- Create blog posts
- Edit existing posts
- Delete posts
- Fields:
  - Title
  - Category (Tips, Education, News)
  - Author
  - Image URL
  - Excerpt
  - Full Content

### 7. Workshop Management (`/admin/workshops`)
- Add new workshops
- Edit workshop details
- Delete workshops
- Fields:
  - Title, Date, Time, Duration
  - Instructor name
  - Price
  - Category (Painting, Drawing, Kids, Craft)
  - Description
  - Max Participants
  - Materials Included checkbox

## Data Storage

All data is currently stored in **localStorage** (browser storage). This means:
- Data persists between sessions
- Data is specific to each browser
- For production, you'll need to connect to a backend API

## Frontend Integration

All admin-managed data automatically appears on the frontend:
- Products added/edited in admin show up in the shop
- Categories appear in navigation and category pages
- Blog posts appear in the blog section
- Workshops appear in the workshops page

## Security Notes

1. **Change default credentials** before going live
2. **Implement proper authentication** (JWT tokens, session management)
3. **Add backend API** to replace localStorage
4. **Add role-based access control** if multiple admins
5. **Add input validation** on backend
6. **Implement CSRF protection**

## Future Enhancements

- Image upload functionality
- Bulk product import/export
- Analytics dashboard
- Email notifications for orders/enquiries
- Inventory management
- Customer management
- Sales reports
- SEO management

## Troubleshooting

**Can't login?**
- Check that AdminProvider is wrapping the app
- Verify credentials match AdminContext.jsx

**Data not showing?**
- Check browser localStorage (DevTools > Application > Local Storage)
- Clear localStorage and re-add data if corrupted

**Changes not reflecting?**
- Refresh the page
- Check that data is being saved to localStorage correctly

