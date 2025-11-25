# 🎨 Section Library Manager Guide

## ✨ What You Just Got!

A **complete admin interface** to create your own modules, sections, and fields!

---

## 🚀 Quick Setup (2 Steps)

### **Step 1: Run New SQL Schema**

You need to add new tables for custom sections:

1. **Go to Supabase Dashboard**: https://supabase.com/dashboard/project/efiteeygaklilpkyhlte
2. **Click "SQL Editor"**
3. **Open file**: `supabase-section-library-schema.sql` in your project
4. **Copy ALL content** and paste into SQL Editor
5. **Click "RUN"**
6. **Should see**: "Success"

**This creates:**
- ✅ `custom_modules` table
- ✅ `section_library` table  
- ✅ `field_registry` table
- ✅ Database functions
- ✅ Seed data (existing modules)

---

### **Step 2: Access the Manager**

**Go to:** http://localhost:3000/admin/section-library

Or click **"Section Library"** button on the homepage!

---

## 🎯 What You Can Do

### **1. Create New Modules** 📦

**Example: Create "Purchase Order" Module**

1. Click **"New Module"** button
2. Fill in:
   - **Name:** `Purchase Order`
   - **Code:** `PurchaseOrder` (unique, no spaces)
   - **Description:** `Purchase order documents`
   - **Icon:** `📝`
3. Click **"Create Module"**

**Result:** New module appears! Now you can create sections for it.

---

### **2. Create Custom Sections** 🎨

**Example: Create "Vendor Information" Section**

1. Click **"New Section"** button
2. **Basic Information:**
   - **Name:** `Vendor Information`
   - **Code:** `vendor_info` (unique, snake_case)
   - **Description:** `Vendor contact and details`

3. **Configuration:**
   - **Module:** Select `Invoice` (or any module)
   - **Layout Type:** `Block` (or `Table` for tabular data)
   - **Width:** `400` px
   - **Height:** `150` px
   - **Global:** OFF (or ON to make available for all modules)

4. **Add Fields:**
   Click **"Add Field"** for each field:
   
   **Field 1:**
   - Key: `vendor_name`
   - Label: `Vendor Name`
   - Type: `text`
   - Visible: ✅

   **Field 2:**
   - Key: `vendor_email`
   - Label: `Email Address`
   - Type: `email`
   - Visible: ✅

   **Field 3:**
   - Key: `vendor_phone`
   - Label: `Phone Number`
   - Type: `phone`
   - Visible: ✅

5. Click **"Create Section"**

**Result:** New section appears in section library!

---

### **3. Use Custom Sections in Editor** ✏️

1. **Go to:** http://localhost:3000/editor
2. **Select module** that has your custom section
3. **Look in left panel** - Your custom section appears!
4. **Click to add it** to your template

**It works just like built-in sections!** 🎉

---

## 📋 Common Use Cases

### **Use Case 1: Add "Purchase Order" Module**

```
Module:
- Name: Purchase Order
- Code: PurchaseOrder
- Icon: 📝

Sections to create:
1. PO Header (po_number, po_date, required_by)
2. Supplier Details (supplier_name, address, contact)
3. Item List (table: item, quantity, unit_price, total)
4. Approval Section (approved_by, signature, date)
```

---

### **Use Case 2: Add "Quotation" Module**

```
Module:
- Name: Quotation
- Code: Quotation
- Icon: 💰

Sections to create:
1. Quote Header (quote_number, quote_date, valid_until)
2. Customer Info (customer_name, company, email)
3. Quote Items (table: description, qty, rate, amount)
4. Terms & Conditions (payment_terms, delivery_time, notes)
5. Quote Total (subtotal, tax, discount, total)
```

---

### **Use Case 3: Add Global "Signature Block" Section**

```
Section:
- Name: Signature Block
- Code: signature_block
- Module: (none - it's global!)
- Global: YES
- Layout: Block

Fields:
- authorized_by (text)
- designation (text)
- signature_date (date)
- signature_image (text - for image path)
```

**This section will appear in ALL modules!**

---

## 🎨 Section Layout Types

### **Block Layout** 📦
Best for: Simple field groups

**Examples:**
- Header information
- Contact details
- Address blocks
- Summary sections

**Visual:** Fields stacked vertically

---

### **Table Layout** 📊
Best for: Multiple rows of data

**Examples:**
- Line items
- Charge breakdown
- Item list
- Transaction history

**Visual:** Tabular data with columns

---

## 📝 Field Types

| Type | Use For | Example |
|------|---------|---------|
| **text** | General text | Names, descriptions |
| **number** | Numbers | Quantities, IDs |
| **date** | Dates | Invoice date, due date |
| **email** | Email addresses | Contact email |
| **phone** | Phone numbers | Contact phone |
| **currency** | Money amounts | Prices, totals |

---

## 💡 Pro Tips

### **Tip 1: Global vs Module-Specific**

**Global Sections** (`is_global: true`):
- ✅ Appear in ALL modules
- ✅ Use for: Company details, footers, signatures
- ✅ Created once, used everywhere

**Module-Specific** (`is_global: false`):
- ✅ Only appear in selected module
- ✅ Use for: Module-specific data
- ✅ Keeps section library organized

---

### **Tip 2: Naming Conventions**

**Module Codes:**
- Use PascalCase: `PurchaseOrder`, `DeliveryNote`
- No spaces or special characters

**Section Codes:**
- Use snake_case: `vendor_info`, `payment_terms`
- Descriptive and unique

**Field Keys:**
- Use snake_case: `invoice_number`, `customer_name`
- Match common naming patterns

---

### **Tip 3: Section Sizing**

**Small sections:** 200-400px
- Single contact info
- Small data blocks

**Medium sections:** 400-600px
- Multiple fields
- Standard blocks

**Full width:** 700px
- Tables
- Full-width headers
- Multi-column data

**Heights:**
- Short: 80-120px (1-3 fields)
- Medium: 120-200px (4-6 fields)
- Tall: 200-300px (tables, many fields)

---

### **Tip 4: Organize with Descriptions**

Always add descriptions to help users understand:
- What the module is for
- What data goes in each section
- When to use global vs specific

---

## 🔄 Workflow

```
1. Create Module (if needed)
         ↓
2. Create Sections for that module
         ↓
3. Define Fields for each section
         ↓
4. Section appears in editor automatically
         ↓
5. Users can now add it to templates!
```

---

## ✅ Complete Example

### **Create "Proforma Invoice" from Scratch**

#### **Step 1: Create Module**
```
Name: Proforma Invoice
Code: ProformaInvoice
Description: Pro-forma invoice for quotations
Icon: 🧾
```

#### **Step 2: Create Sections**

**Section 1: Proforma Header**
```
Code: proforma_header
Layout: block
Size: 400 × 120px
Global: No

Fields:
- proforma_number (text)
- proforma_date (date)
- valid_until (date)
- reference (text)
```

**Section 2: Buyer Information**
```
Code: buyer_info
Layout: block
Size: 350 × 150px
Global: No

Fields:
- buyer_name (text)
- buyer_company (text)
- buyer_address (text)
- buyer_contact (phone)
```

**Section 3: Quote Items**
```
Code: quote_items
Layout: table
Size: 700 × 250px
Global: No

Fields:
- item_code (text)
- description (text)
- quantity (number)
- unit_price (currency)
- total (currency)
```

**Section 4: Payment Terms**
```
Code: payment_terms
Layout: block
Size: 700 × 100px
Global: No

Fields:
- advance_payment (currency)
- balance_payment (text)
- payment_method (text)
```

#### **Step 3: Use in Editor**
1. Go to editor
2. Select "Proforma Invoice" module
3. All 4 sections appear in left panel
4. Click to add them to canvas
5. Build your template!

---

## 🎊 What Happens Now

### **Before (Hardcoded):**
- ❌ Sections defined in code
- ❌ Need developer to add sections
- ❌ Can't customize without code change

### **After (Dynamic):**
- ✅ Sections managed in UI
- ✅ Users add their own sections
- ✅ No code changes needed
- ✅ Instant updates in editor
- ✅ Stored in database

---

## 📊 Quick Reference

| Action | Where | Button |
|--------|-------|--------|
| **Manage Sections** | Homepage | "Section Library" |
| **Create Module** | Section Library | "New Module" |
| **Create Section** | Section Library | "New Section" |
| **Delete Module** | Module card | Trash icon |
| **Delete Section** | Section card | Trash icon |
| **Use Section** | Editor | Click in left panel |

---

## 🐛 Troubleshooting

### **Q: New section not appearing in editor?**

**Check:**
1. Section is Active?
2. Correct module selected?
3. Is it global or module-specific?
4. Refresh browser?

---

### **Q: Can't create section - error message?**

**Common issues:**
1. **Code not unique** - Use different code
2. **Missing required fields** - Fill name and code
3. **No fields added** - Add at least one field
4. **Supabase not setup** - Check database connection

---

### **Q: Section appears blank in template?**

**This is normal!** Sections show field placeholders. They'll populate with real data when you generate the actual PDF.

---

## 🎉 Success!

You now have a **fully dynamic section library system**!

**What you can do:**
- ✅ Create unlimited modules
- ✅ Create unlimited sections
- ✅ Define custom fields
- ✅ Use immediately in editor
- ✅ No code changes needed

---

## 🚀 Next Steps

1. **Run the SQL schema** (if you haven't)
2. **Create your first custom module**
3. **Add some sections**
4. **Test in the editor**
5. **Build amazing templates!**

---

**Access the manager:** http://localhost:3000/admin/section-library

**Have fun building!** 🎨✨

