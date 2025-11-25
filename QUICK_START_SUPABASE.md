# ⚡ Quick Start - Supabase (5 Minutes)

Ultra-fast setup guide to get templates saving to database NOW!

---

## 🎯 Goal

Get templates saving permanently to Supabase database in 5 minutes!

---

## 📋 Checklist

### ☐ Step 1: Create Supabase Account (1 min)
- Visit: https://supabase.com
- Click "Start your project"
- Sign in with GitHub
- **FREE - No credit card!**

### ☐ Step 2: Create Project (1 min)
- Click "New Project"
- Name: `pdf-templates`
- Set database password (save it!)
- Choose region
- Click "Create"
- **Wait 2 minutes** ☕

### ☐ Step 3: Run SQL (1 min)
- Click "SQL Editor" in sidebar
- Click "+ New query"
- **Copy content** from `supabase-schema.sql`
- **Paste** into editor
- Click **"Run"**
- Should see: "Success"

### ☐ Step 4: Get API Keys (1 min)
- Click "Settings" (gear icon)
- Click "API"
- **Copy these 2 values:**
  - Project URL
  - anon public key

### ☐ Step 5: Configure App (1 min)

**Create file:** `.env.local` in project root

**Add these lines:**
```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Replace** with YOUR actual values!

### ☐ Step 6: Restart Server
```bash
# Stop server (Ctrl+C)
# Start again:
npm run dev
```

---

## ✅ Test It Works

1. **Go to:** http://localhost:3000/editor
2. **Create a template** and click Save
3. **Success message** should say: "saved to the database"
4. **Refresh page** - template still there! 🎉

---

## 🎉 Done!

Your templates now save permanently!

**See full guide:** `SUPABASE_SETUP_GUIDE.md`

---

## 🐛 Not Working?

### Check These:
1. ✅ `.env.local` file in project ROOT?
2. ✅ No typos in environment variables?
3. ✅ Restart dev server?
4. ✅ SQL schema ran successfully?

### Still issues?
Check console for errors and see full guide.

---

**That's it!** 🚀

