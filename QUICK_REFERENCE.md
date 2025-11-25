# ⚡ Quick Reference Card

## 🔗 URLs

| Page | URL |
|------|-----|
| **Landing** | http://localhost:3000 |
| **Editor** | http://localhost:3000/editor |
| **Templates** | http://localhost:3000/templates |

---

## 🎯 Key Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production
npm run start

# Lint code
npm run lint
```

---

## 📦 Modules

| Module | Icon | Use Case |
|--------|------|----------|
| Invoice | 📄 | Commercial invoices with GST |
| Indent | 📋 | Transportation indent requests |
| ePOD | ✅ | Electronic proof of delivery |
| eLR | 🚚 | Electronic lorry receipt |

---

## 🎨 Editor Shortcuts

| Action | How To |
|--------|--------|
| **Add Section** | Click section card in left panel |
| **Move Section** | Click & drag on canvas |
| **Select Section** | Click on section |
| **Edit Properties** | Select section → edit in right panel |
| **Delete Section** | Select section → click Delete |
| **Toggle Grid** | Click "Grid ON/OFF" button |
| **Preview** | Click "Preview" button |
| **Save** | Click "Save" button |

---

## 📁 File Structure

```
app/
├── page.tsx              # Landing page
├── editor/page.tsx       # Template editor
└── templates/page.tsx    # Template list

components/ui/            # UI components

lib/utils.ts              # Utilities

package.json              # Dependencies
```

---

## 🎨 Customization Points

```typescript
// Add module (app/editor/page.tsx)
type ModuleName = 'Invoice' | 'Indent' | 'ePOD' | 'eLR' | 'NewModule'

// Add sections (app/editor/page.tsx)
const MOCK_SECTIONS = {
  NewModule: [...]
}

// Colors (app/globals.css)
:root {
  --primary: ...
}
```

---

## 🗄️ Database (Optional)

```bash
# 1. Create Supabase project
# 2. Run supabase-schema.sql
# 3. Add .env.local:

NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

---

## 🚀 Deploy

```bash
# Vercel (easiest)
1. Push to GitHub
2. vercel.com → Import
3. Deploy

# Manual
npm run build
npm run start
```

---

## 📚 Docs

- **START_HERE.md** - Quick start
- **README.md** - Full docs
- **SETUP_GUIDE.md** - Detailed setup
- **🎉 NEW_INDEPENDENT_PROJECT.md** - What's new

---

## 💡 Tips

✨ **Start simple** - Use mock data first  
📏 **Use grid** - Align sections precisely  
👁️ **Preview often** - Check layout  
💾 **Save early** - Export config from console  
📖 **Read docs** - Check all .md files  

---

**Keep this handy!** 📌

