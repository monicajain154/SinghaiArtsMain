# Supplier Management Guide - Singhai Arts Admin

## Overview
The Supplier Management module allows you to store and manage all supplier information in one centralized location. This includes contact details, payment information, business terms, and more.

## Accessing Supplier Management

1. Log in to the Admin Panel at `/admin/login`
   - Username: `admin`
   - Password: `admin123`

2. From the Dashboard, click on **Suppliers** in the sidebar menu (🏭 icon)
   - Or navigate directly to `/admin/suppliers`

3. You can also click the **"Manage Suppliers"** button from the Dashboard quick actions

## Features

### Add New Supplier

1. Click **"+ Add New Supplier"** button
2. Fill in the supplier details across different sections:

#### Basic Information
- **Supplier Name** (required) - Full business name of the supplier
- **Email** (required) - Primary email address
- **Phone Number** (required) - Primary contact number
- **Alternate Phone** - Secondary contact number (optional)

#### Address Information
- **Street Address** - Complete physical address
- **City** - City where supplier is located
- **State** - State or Province
- **Pincode** - Postal code

#### Tax & Bank Information
- **GST Number** - Goods and Services Tax registration number
- **Bank Name** - Name of the bank
- **Account Holder Name** - Name of the account holder
- **Bank Account Number** - Full account number
- **IFSC Code** - Indian Financial System Code for bank transfers

#### Business Information
- **Product Categories** (comma-separated) - Types of products supplied
  - Example: Canvas, Paints, Brushes, Oil Colors
- **Payment Terms** - Terms agreed upon
  - Example: Net 30, 50% Advance, COD, Post-dated cheques
- **Minimum Order Value** (₹) - Lowest order amount supplier accepts
- **Lead Time** (days) - Typical delivery time in days

#### Additional Information
- **Notes** - Any special instructions or additional details
- **Status** - Active, Inactive, or Pending

3. Click **"Add Supplier"** to save

### Edit Supplier

1. Find the supplier in the table
2. Click **"View/Edit"** button in the Actions column
3. Update any information in the form
4. Click **"Update Supplier"** to save changes

### Delete Supplier

1. Find the supplier in the table
2. Click **"Delete"** button in the Actions column
3. Confirm the deletion when prompted

### View Suppliers

The suppliers table displays:
- Supplier Name
- Email
- Phone Number
- City
- Product Categories
- Status (color-coded: Green=Active, Red=Inactive, Yellow=Pending)

## Data Storage

All supplier information is stored in your browser's **localStorage** under the key `suppliers`. 

⚠️ **Important Notes:**
- Data is browser-specific (not synced across devices)
- Data persists between sessions
- Clearing browser data/cache will delete all suppliers
- For production, integrate with a backend database

## Best Practices

### Organization
- Keep supplier categories consistent (e.g., always use "Oil Colors" not "Oil Paint")
- Use clear, professional names for suppliers
- Maintain complete bank information for payments

### Contact Information
- Always verify email addresses and phone numbers
- Keep alternate contact details updated
- Note any contact person changes in the Notes field

### Payment Terms
- Document agreed payment terms clearly
- Update payment terms if they change
- Track payment history separately if needed

### Status Management
- Mark suppliers as "Pending" while verifying their information
- Change to "Active" once verified and ready to order
- Mark as "Inactive" for suppliers you no longer use

## Example Supplier Entry

**Basic Information:**
- Name: Artisan Colors Ltd
- Email: info@artisancolors.com
- Phone: +91-7999-XXXXX
- Alternate Phone: +91-8999-XXXXX

**Address:**
- Address: Plot No. 45, Industrial Area
- City: Indore
- State: Madhya Pradesh
- Pincode: 452010

**Tax & Bank:**
- GST: 23AABCU9603R1Z0
- Bank Name: HDFC Bank
- Account Holder: Artisan Colors Ltd
- Account Number: 50100123456789
- IFSC: HDFC0000123

**Business:**
- Categories: Oil Colors, Acrylic Paints, Canvas Boards
- Payment Terms: Net 30, 50% Advance
- Min Order: ₹5,000
- Lead Time: 7 days

**Status:** Active

## Future Enhancements

- Supplier performance ratings
- Order history tracking
- Price catalogs per supplier
- Document attachment (invoices, agreements)
- Supplier communication history
- Portal for suppliers to update their information
- Backend API integration for cloud storage

## Troubleshooting

**Can't see supplier data?**
- Check that you're logged in as admin
- Verify that suppliers have been added
- Check browser localStorage (DevTools > Application > Local Storage)

**Data disappeared?**
- Check if localStorage was cleared recently
- Browser data/cache clearing removes all stored data
- Always back up important data before clearing cache

**Payment information not showing?**
- All fields are optional except Name, Email, and Phone
- You can add/edit bank details at any time

## Contact & Support

For issues or feature requests, contact your development team.
