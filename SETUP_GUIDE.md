# 🚀 PDF Template Builder - Setup Guide

Complete guide to get the PDF Template Builder up and running on your machine.

---

## ⚡ Quick Start (5 minutes)

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Open in Browser

Visit: **http://localhost:3000**

**That's it!** The template builder works immediately with built-in mock data. No database setup required for demo mode.

---

## 🎯 What You Can Do Without Database

✅ Create templates visually  
✅ Add and position sections  
✅ Customize fields and labels  
✅ Preview templates  
✅ Toggle grid overlay  
✅ Switch between modules  
✅ Export configuration (console log)  

---

## 🗄️ Adding Database (Optional)

To save templates persistently, integrate with Supabase:

### 1. Create Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Create a new account (free tier available)
3. Create a new project
4. Wait for project to initialize (~2 minutes)

### 2. Run Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Copy content from `supabase-schema.sql`
3. Paste and run the SQL
4. Verify tables were created in **Table Editor**

### 3. Get API Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - Project URL
   - `anon` public key
   - `service_role` secret key

### 4. Create Environment File

Create `.env.local` in project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
```

### 5. Update Code

See `MIGRATION_GUIDE.md` for detailed code changes to connect Supabase.

---

## 📦 System Requirements

### Required

- **Node.js** 18.0.0 or higher
- **npm** or **yarn** or **bun**
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Optional

- **Supabase account** (for database persistence)
- **Git** (for version control)

---

## 🛠️ Development Setup

### Project Structure

```
pdf-template-builder/
├── app/                      # Next.js app directory
│   ├── page.tsx              # Landing page
│   ├── editor/               # Template editor
│   └── templates/            # Template list
├── components/               # React components
│   └── ui/                   # shadcn/ui components
├── lib/                      # Utilities
├── hooks/                    # React hooks
└── types/                    # TypeScript types
```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # Run ESLint
```

### Environment Variables

```bash
# Required for Supabase (optional for demo)
NEXT_PUBLIC_SUPABASE_URL=         # Your Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=    # Supabase anon key
SUPABASE_SERVICE_ROLE_KEY=        # Supabase service role key

# Optional
NODE_ENV=development              # Environment (development/production)
```

---

## 🔧 Configuration

### Tailwind CSS

Edit `tailwind.config.ts` to customize:

- Colors
- Fonts
- Spacing
- Breakpoints

### TypeScript

Edit `tsconfig.json` for TypeScript settings:

- Path aliases
- Strict mode
- Target ES version

### Next.js

Edit `next.config.mjs` for Next.js configuration:

- Image optimization
- Redirects
- Headers

---

## 📝 Adding Custom Modules

### 1. Update Type Definition

Edit `app/editor/page.tsx`:

```typescript
type ModuleName = 'Invoice' | 'Indent' | 'ePOD' | 'eLR' | 'YourModule'
```

### 2. Add Mock Sections

```typescript
const MOCK_SECTIONS = {
  // ... existing modules
  YourModule: [
    {
      id: 'your-section',
      name: 'Your Section Name',
      code: 'your_section_code',
      layout_type: 'block',
      default_width: 350,
      default_height: 150,
      default_fields: ['field1', 'field2'],
      is_global: false
    }
  ]
}
```

### 3. Add to Module Selector

```tsx
<SelectContent>
  {/* ... existing modules */}
  <SelectItem value="YourModule">📄 Your Module</SelectItem>
</SelectContent>
```

---

## 🎨 Customizing UI

### Colors

Edit `app/globals.css`:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --secondary: 210 40% 96.1%;
  /* ... more colors */
}
```

### Fonts

Edit `app/layout.tsx`:

```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({ subsets: ["latin"] });
```

### Components

All UI components are in `components/ui/` and can be customized:

```bash
components/ui/
├── button.tsx
├── card.tsx
├── input.tsx
└── ... more
```

---

## 🐛 Troubleshooting

### Port 3000 already in use

```bash
# Kill existing process
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Module not found errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors

```bash
# Regenerate type definitions
npx next telemetry disable
npm run dev
```

### Build fails

```bash
# Check Node version
node --version  # Should be >= 18.0.0

# Update dependencies
npm update

# Clear Next.js cache
rm -rf .next
npm run build
```

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub/GitLab/Bitbucket
2. Visit [vercel.com](https://vercel.com)
3. Import repository
4. Add environment variables
5. Deploy!

### Manual Deployment

```bash
# Build
npm run build

# Start server
npm run start
```

---

## 📚 Next Steps

1. ✅ **Complete this setup guide**
2. 📖 **Read [README.md](README.md)** - Feature overview
3. 🎨 **Try the editor** - Create your first template
4. 🗄️ **Add Supabase** - See [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md)
5. 🚀 **Deploy** - Share with your team

---

## 💡 Tips

- **Start with demo mode** - No database needed
- **Use grid snapping** - Align sections precisely
- **Try preview mode** - See how templates look
- **Save configurations** - Export JSON from console
- **Read the docs** - Check all markdown files

---

## 📞 Support

- 📖 **Documentation** - Check all `.md` files
- 🐛 **Issues** - Report bugs
- 💬 **Discussions** - Ask questions
- 📧 **Email** - Contact support

---

**Happy template building!** 🎉

