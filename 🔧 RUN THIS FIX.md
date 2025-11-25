# 🔧 Quick Fix: Sections Not Loading

## The Problem
Your sections aren't showing because of a **module code mismatch**:
- Database modules use: `'Invoice'`, `'Indent'`, `'ePOD'`, `'eLR'`
- Sample sections used: `'invoice'`, `'indent'`, `'epod'`, `'elr'`

## The Solution (2 minutes)

### Step 1: Open Supabase
👉 https://supabase.com/dashboard/project/efiteeygaklilpkyhlte

### Step 2: Go to SQL Editor
Click **SQL Editor** in the left sidebar

### Step 3: Run the Fix
1. Click **New Query**
2. Open this file: `COMPLETE-FIX.sql`
3. Copy **all contents**
4. Paste into SQL Editor
5. Click **Run** (or Cmd/Ctrl + Enter)

### Step 4: Verify Results
You should see output like:
```
Invoice sections: 6
Indent sections: 3
ePOD sections: 4
eLR sections: 6
```

### Step 5: Refresh Editor
Go back to: http://localhost:3000/editor

**Your sections will now appear!** 🎉

---

## What the Fix Does

1. **Updates module codes** - Changes `'invoice'` → `'Invoice'`, etc.
2. **Makes function case-insensitive** - Prevents future issues
3. **Verifies the fix** - Shows you section counts

---

## After the Fix

You'll see sections like:
- **Invoice:** Company Header, Invoice Details, Line Items, Tax Summary, etc.
- **Indent:** Indent Header, Route Information, Vehicle Requirements
- **ePOD:** POD Header, Delivery Details, Items Delivered, Signature
- **eLR:** LR Header, Consignor/Consignee, Transport Details, Freight Charges

---

**Ready?** Just run `COMPLETE-FIX.sql` in Supabase and you're done! ✅

