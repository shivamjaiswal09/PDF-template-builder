# 🗄️ Supabase Setup Guide - Save Templates to Database

Complete guide to connect your PDF Template Builder to Supabase for permanent storage!

---

## ✅ What You'll Get

After setup:
- ✅ **Permanent storage** - Templates saved forever
- ✅ **Cross-device access** - Access from anywhere
- ✅ **Auto-sync** - Changes save instantly
- ✅ **Version history** - Track changes
- ✅ **Backup** - Your data is safe
- ✅ **Shareable** - Deploy and share

---

## 🚀 Setup (15 Minutes)

### Step 1: Create Supabase Account (2 minutes)

1. **Visit:** [supabase.com](https://supabase.com)
2. **Click:** "Start your project"
3. **Sign in** with GitHub (recommended) or email
4. **It's FREE!** No credit card required

---

### Step 2: Create New Project (3 minutes)

1. **Click:** "New Project"
2. **Enter details:**
   - **Name:** `pdf-template-builder` (or anything you like)
   - **Database Password:** Create a strong password (save it!)
   - **Region:** Choose closest to you
3. **Click:** "Create new project"
4. **Wait ~2 minutes** for project to initialize ☕

---

### Step 3: Run Database Schema (2 minutes)

1. In Supabase dashboard, click **"SQL Editor"** in left sidebar
2. Click **"+ New query"**
3. **Open** `supabase-schema.sql` file in your project
4. **Copy** all content (it's a complete SQL script)
5. **Paste** into Supabase SQL Editor
6. **Click:** "Run" button (bottom right)
7. **Verify:** You should see "Success. No rows returned"

**What this does:**
- Creates `pdf_templates` table
- Creates `template_versions` table (for history)
- Sets up indexes for performance
- Adds sample invoice template
- Configures security policies

---

### Step 4: Get API Credentials (2 minutes)

1. In Supabase dashboard, click **"Settings"** (gear icon)
2. Click **"API"** in left menu
3. **Find these 2 values:**

   **Project URL:**
   ```
   https://xxxxxxxxxxxxx.supabase.co
   ```

   **anon public key:**
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ....(very long string)
   ```

4. **Keep this tab open!** You'll need these values

---

### Step 5: Configure Your App (3 minutes)

1. **Go to project folder:**
   ```bash
   cd "/Users/admin/Desktop/PDF Template Builder"
   ```

2. **Create `.env.local` file:**
   ```bash
   touch .env.local
   ```

3. **Open `.env.local` in your editor**

4. **Add these lines** (replace with YOUR values):
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ....
   ```

5. **Save the file**

---

### Step 6: Restart Your App (1 minute)

1. **Stop the dev server** (Ctrl+C in terminal)
2. **Restart it:**
   ```bash
   npm run dev
   ```
3. **Open:** http://localhost:3000

---

## 🎉 Test It Works!

### Test 1: Create Template

1. Go to http://localhost:3000/editor
2. Enter template name: "Test Template"
3. Select module: "Invoice"
4. Add a section
5. Click **"Save"**
6. You should see: **"Template saved!"** with "saved to the database"

### Test 2: Verify in Supabase

1. Go to Supabase dashboard
2. Click **"Table Editor"** in left sidebar
3. Select **"pdf_templates"** table
4. You should see your "Test Template" row! 🎉

### Test 3: Load Templates

1. Go to http://localhost:3000/templates
2. You should see "Connected to database" message
3. Your templates should appear!

---

## 🎯 Features Now Working

### ✅ Before Setup (Mock Data):
- ❌ Templates disappear on refresh
- ❌ Can't share templates
- ❌ No backup
- ❌ Browser-only storage

### ✅ After Setup (Supabase):
- ✅ **Templates persist forever**
- ✅ **Access from any device**
- ✅ **Automatic backups**
- ✅ **Can deploy to Vercel**
- ✅ **Version history** (optional feature)
- ✅ **Multi-user support** (optional feature)

---

## 🔍 Verify Setup

Check if Supabase is working:

```bash
# Look for this in console when you save:
"Template saved to the database"

# On templates page, header should show:
"X templates • Connected to database"
```

If you see these messages, **you're all set!** 🎉

---

## 🐛 Troubleshooting

### ❌ "Failed to save template"

**Check:**
1. `.env.local` file exists in project root?
2. Environment variables are correct?
3. Supabase project is active?
4. SQL schema ran successfully?

**Fix:**
```bash
# Verify .env.local content
cat .env.local

# Restart dev server
npm run dev
```

### ❌ "Using local storage" message

**Means:** Environment variables not loaded

**Fix:**
1. Ensure `.env.local` is in project ROOT (not in subdirectory)
2. File should start with variables (no extra spaces)
3. Restart dev server completely

### ❌ "Row Level Security" error

**Fix:** Already handled in schema! RLS is enabled with allow-all policy.

If you still see errors:
```sql
-- Run in Supabase SQL Editor:
ALTER TABLE pdf_templates ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all operations on pdf_templates" ON pdf_templates;
CREATE POLICY "Allow all operations on pdf_templates" ON pdf_templates FOR ALL USING (true);
```

---

## 📊 View Your Data

### In Supabase Dashboard:

1. **Table Editor** - See all templates
   - Click rows to edit
   - Delete unwanted templates
   - Export as CSV

2. **SQL Editor** - Run queries
   ```sql
   -- Get all templates
   SELECT * FROM pdf_templates WHERE deleted_at IS NULL;
   
   -- Count by module
   SELECT module, COUNT(*) FROM pdf_templates 
   WHERE deleted_at IS NULL GROUP BY module;
   
   -- Recent templates
   SELECT name, module, updated_at FROM pdf_templates 
   WHERE deleted_at IS NULL ORDER BY updated_at DESC LIMIT 10;
   ```

3. **API Docs** - View auto-generated API

---

## 🚀 Advanced Features

### Enable Version History

Already set up! Each save can create a version:

```typescript
// In your code, add versioning:
await supabase.from('template_versions').insert({
  template_id: templateId,
  version_number: versionNum,
  sections: sections,
  page_config: config
})
```

### Add Multi-User Support

Update RLS policies:

```sql
-- Add user_id column
ALTER TABLE pdf_templates ADD COLUMN user_id UUID REFERENCES auth.users(id);

-- Update policy
DROP POLICY "Allow all operations on pdf_templates" ON pdf_templates;
CREATE POLICY "Users can manage own templates" ON pdf_templates
  FOR ALL USING (auth.uid() = user_id);
```

### Backup Your Data

```bash
# In Supabase dashboard:
Settings → Database → Backups → Download
```

---

## 💰 Costs

### Free Tier (Your Current Plan):
- ✅ **500 MB database** (thousands of templates)
- ✅ **50 MB file storage**
- ✅ **2 GB bandwidth/month**
- ✅ **50,000 monthly active users**
- ✅ **Unlimited API requests**
- ✅ **7-day log retention**
- ✅ **Community support**

**Perfect for this project!** 💚

### Paid Plans (if needed later):
- **Pro:** $25/month - 8 GB database, more bandwidth
- **Team:** $599/month - Priority support, more features
- **Enterprise:** Custom pricing

**You likely won't need paid plans!**

---

## 🔐 Security Notes

### ✅ What's Secure:
- HTTPS encryption (all data encrypted in transit)
- Database password protected
- Row Level Security enabled
- API keys are public-safe (anon key)
- Data backed up automatically

### ⚠️ Production Checklist:
- [ ] Add authentication (Supabase Auth)
- [ ] Update RLS policies for multi-user
- [ ] Enable database backups
- [ ] Set up monitoring
- [ ] Configure CORS properly

---

## 📚 Next Steps

1. ✅ **Templates now save!** Test creating a few
2. 🚀 **Deploy to Vercel** - See [VERCEL_DEPLOYMENT.md]
3. 🎨 **Customize** - Add more fields, sections
4. 📖 **Learn more** - [Supabase Docs](https://supabase.com/docs)

---

## 🎊 Congratulations!

Your templates now save permanently! 🎉

**Before:** Templates disappeared on refresh  
**After:** Templates stored safely in Supabase  

**You can now:**
- ✅ Create templates with confidence
- ✅ Access from any device
- ✅ Deploy to production
- ✅ Share with others
- ✅ Scale to thousands of templates

---

## 📞 Need Help?

- 📖 **Supabase Docs**: https://supabase.com/docs
- 💬 **Community**: https://github.com/supabase/supabase/discussions
- 🐛 **Issues**: Check console for error messages
- 📧 **Support**: support@supabase.com

---

**Happy building!** 🎨✨

