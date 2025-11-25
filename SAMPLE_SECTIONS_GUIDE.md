# 📚 Sample Sections Guide

## Overview
I've created **19 production-ready sections** for your PDF Template Builder, covering all 4 modules with real-world fields and layouts.

---

## 📊 What's Included

### **Invoice Module** (6 sections, 51 fields)
1. **Company Header** (Block) - Logo, name, address, contact details, GST
2. **Invoice Details** (Block) - Invoice #, dates, PO reference
3. **Bill To / Ship To** (Block) - Customer billing and shipping addresses
4. **Line Items** (Table) - Product list with HSN, qty, rate, GST, totals
5. **Tax Summary** (Block) - CGST, SGST, IGST breakdown
6. **Payment Terms** (Block) - Bank details and payment instructions

### **Indent Module** (3 sections, 21 fields)
7. **Indent Header** (Block) - Request number, date, priority
8. **Route Information** (Block) - Pickup/delivery locations with contacts
9. **Vehicle Requirements** (Table) - Vehicle types, capacity, loading dates

### **ePOD Module** (4 sections, 28 fields)
10. **POD Header** (Block) - POD number, delivery date, references
11. **Delivery Details** (Block) - Recipient info and delivery address
12. **Items Delivered** (Table) - Delivery checklist with condition status
13. **Signature Section** (Block) - Signature capture and verification

### **eLR Module** (6 sections, 44 fields)
14. **LR Header** (Block) - LR number, date, transporter details
15. **Consignor & Consignee** (Block) - Sender and receiver information
16. **Transport Details** (Block) - Vehicle and driver details
17. **Consignment Details** (Table) - Package list with weight and dimensions
18. **Freight Charges** (Table) - Detailed charge breakdown with GST
19. **LR Total Summary** (Block) - Total freight charges

---

## 🚀 How to Add These Sections

### Step 1: Copy the SQL File
The file is ready at: `/Users/admin/Desktop/PDF Template Builder/sample-sections.sql`

### Step 2: Run in Supabase
1. Go to your Supabase project: https://supabase.com/dashboard/project/efiteeygaklilpkyhlte
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**
4. Open `sample-sections.sql` and copy all contents
5. Paste into the SQL Editor
6. Click **Run** (or press Cmd/Ctrl + Enter)

### Step 3: Verify
You should see a result showing:
```
modules_count | sections_count | fields_count
4             | 23+            | 144+
```

---

## ✨ What You Can Do Now

### **1. Create Professional Templates**
- Open the editor: http://localhost:3000/editor
- Select a module (Invoice, Indent, ePOD, or eLR)
- Drag sections from the left panel onto the canvas
- All fields are pre-configured and ready to use!

### **2. Customize Sections**
- Go to Section Library: http://localhost:3000/admin/section-library
- Edit existing sections
- Add/remove/reorder fields
- Adjust default fonts and visibility

### **3. Build Real Documents**
Each section is production-ready with:
- ✅ Proper field types (text, number, date, currency, phone, email)
- ✅ Appropriate default font sizes
- ✅ Logical field ordering
- ✅ Industry-standard labels
- ✅ GST-compliant structures (for Indian businesses)

---

## 🎨 Section Types

### **Block Sections**
- Free-form layout for headers, details, summaries
- Position fields anywhere
- Good for: Headers, addresses, signatures, totals

### **Table Sections**
- Row-based layout for line items
- Automatic column formatting
- Good for: Product lists, charges, delivery items, packages

---

## 💡 Tips for Using Sections

1. **Start with a module** - Always select your module first (Invoice, Indent, etc.)
2. **Add header sections first** - Company info, document details
3. **Then tables** - Line items, charges, packages
4. **Finish with summaries** - Totals, signatures, terms
5. **Customize labels** - Rename fields to match your business needs
6. **Hide unused fields** - Keep templates clean and focused

---

## 🔧 Example Template Structures

### **Complete Invoice Template**
```
1. Company Header (top)
2. Invoice Details (top right)
3. Bill To / Ship To (below header)
4. Line Items Table (center)
5. Tax Summary (bottom right)
6. Payment Terms (bottom)
```

### **Complete eLR Template**
```
1. LR Header (top)
2. Consignor & Consignee (below header)
3. Transport Details (middle)
4. Consignment Details Table (center)
5. Freight Charges Table (below consignment)
6. LR Total Summary (bottom right)
```

---

## 🎯 Next Steps

1. **Run the SQL** → Add all sample sections to your database
2. **Open the Editor** → Start building your first template
3. **Drag & Drop** → Position sections on the canvas
4. **Customize** → Adjust labels, fonts, and visibility
5. **Save** → Your template is ready to use!

---

## 📝 Notes

- All sections follow Indian GST standards
- Phone numbers use proper validation
- Currency fields are formatted correctly
- Dates use standard formats
- All fields have sensible defaults

**Need more sections?** Use the Section Library admin panel to create custom ones!

---

**Happy Template Building! 🚀**

