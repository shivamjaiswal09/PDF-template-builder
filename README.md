# 📄 PDF Template Builder

A **modular, drag-and-drop PDF template builder** with support for multiple document types (Invoice, Indent, ePOD, eLR) and dynamic field configuration.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

### 🎨 **Visual Template Editor**
- Drag & drop sections onto canvas
- Real-time positioning with grid snapping
- WYSIWYG interface
- Preview mode with sample data

### 📦 **Module-Aware Sections**
- **Invoice** - Headers, customer details, line items, GST summary, totals
- **Indent** - Indent details, route information
- **ePOD** - Proof of delivery information
- **eLR** - Lorry receipt details

### 🔧 **Powerful Configuration**
- Customize field labels (aliases)
- Show/hide fields per section
- Adjust section position & size
- Toggle headers and borders
- Grid overlay for precise alignment

### 🗄️ **Database Integration** (Optional)
- Supabase support for persistence
- Template versioning
- Audit logging
- Field registry
- Section library

### 🚀 **Modern Tech Stack**
- Next.js 14 (App Router)
- TypeScript
- shadcn/ui + Tailwind CSS
- @dnd-kit for drag & drop
- React Query for state management

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Open Browser

Visit: **http://localhost:3000**

---

## 📖 Usage

### **Working with Mock Data (No Database Required)**

The template builder works immediately with built-in mock data:

1. **Select a Module** - Choose from Invoice, Indent, ePOD, or eLR
2. **Add Sections** - Click section cards to add them to canvas
3. **Drag to Position** - Click and drag sections to arrange layout
4. **Edit Properties** - Select sections to customize in right panel
5. **Preview** - Toggle preview mode to see with sample data
6. **Save** - (Demo mode shows alert, see below for database setup)

### **Adding Database Persistence**

To enable saving templates to a database:

1. **Create Supabase Account** - Visit [supabase.com](https://supabase.com)
2. **Create Project** - Set up a new Supabase project
3. **Run Schema** - Execute `supabase-schema.sql` in SQL Editor
4. **Add Environment Variables**:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

5. **Update Code** - See `MIGRATION_GUIDE.md` for detailed steps

---

## 📁 Project Structure

```
pdf-template-builder/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── editor/
│   │   └── page.tsx                # Template editor
│   ├── templates/
│   │   └── page.tsx                # Template list
│   └── api/
│       └── templates/              # API routes
├── components/
│   ├── editor/
│   │   ├── EditorCanvas.tsx        # Main canvas
│   │   ├── SectionLibraryPanel.tsx # Section library
│   │   └── PropertiesPanel.tsx     # Properties editor
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── supabase.ts                 # Supabase client
│   └── utils.ts                    # Utilities
├── types/
│   └── template.ts                 # TypeScript interfaces
└── public/                         # Static assets
```

---

## 🎯 Core Concepts

### **Modules**

Document types with specific section sets:

- **Invoice** - Commercial invoices with GST
- **Indent** - Transportation indent requests
- **ePOD** - Electronic proof of delivery
- **eLR** - Electronic lorry receipt

### **Sections**

Reusable layout blocks with predefined fields:

- **Block Layout** - Simple field groups (headers, details)
- **Table Layout** - Tabular data (line items)

### **Fields**

Individual data points within sections:

- **Field Key** - Unique identifier (e.g., `invoice_number`)
- **Alias Label** - Display name (e.g., "Invoice #")
- **Visibility** - Show/hide toggle
- **Styling** - Font size, formatting

### **Templates**

Complete document layouts:

- Page size (A4, Letter, etc.)
- Positioned sections with field configuration
- Version history
- Metadata (name, description, created date)

---

## 🎨 UI Features

### **Editor Canvas**

- A4/Letter page dimensions
- Grid overlay (10px)
- Zoom controls
- Pan with spacebar + drag
- Section highlighting on hover/select

### **Section Library Panel**

- Filterable by module
- Global vs module-specific sections
- Drag or click to add
- Visual indicators (block/table, dimensions)

### **Properties Panel**

- **Position & Size** - X, Y, width, height
- **Appearance** - Header, border toggles
- **Field Configuration** - Aliases, visibility
- **Quick Actions** - Delete, duplicate

### **Preview Mode**

- Toggle between edit and preview
- Sample data population
- Visual validation
- Export-ready view

---

## 🔌 API Reference

### **Templates**

```typescript
// Create template
POST /api/templates
Body: { name, moduleName, config }

// List templates
GET /api/templates?module=Invoice

// Get template
GET /api/templates/:id

// Update template
PUT /api/templates/:id
Body: { config }

// Delete template
DELETE /api/templates/:id
```

### **Sections Library**

```typescript
// List sections
GET /api/sections?module=Invoice

// Get section
GET /api/sections/:id
```

### **Field Registry**

```typescript
// List fields
GET /api/fields?module=Invoice

// Get field
GET /api/fields/:key
```

---

## 🛠️ Development

### **Add New Module**

1. Update `ModuleName` type in `types/template.ts`
2. Add sections to mock data or database
3. Add fields to field registry
4. Create default layout in `lib/defaultLayouts.ts`

### **Add New Section**

1. Define in section library (database or mock)
2. Specify layout type (block/table)
3. Set default dimensions
4. List default fields

### **Add New Field**

1. Add to field registry
2. Specify module
3. Set data type
4. Define validation rules

### **Customize Styling**

All styling uses Tailwind CSS and shadcn/ui themes:

- Update `tailwind.config.ts` for global changes
- Modify `app/globals.css` for custom styles
- Use `cn()` utility for conditional classes

---

## 📚 Documentation

- **[Setup Guide](SETUP_GUIDE.md)** - Detailed installation instructions
- **[Migration Guide](MIGRATION_GUIDE.md)** - Add Supabase integration
- **[Implementation Guide](IMPLEMENTATION_GUIDE.md)** - Code walkthrough
- **[API Documentation](API_DOCUMENTATION.md)** - Complete API reference
- **[Schema Documentation](SCHEMA_DOCUMENTATION.md)** - Database schema

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Supabase](https://supabase.com/) - Backend as a service
- [@dnd-kit](https://dndkit.com/) - Drag and drop library
- [Tailwind CSS](https://tailwindcss.com/) - Styling

---

## 📧 Support

For questions or support:

- 📖 [Documentation](./docs)
- 🐛 [Issue Tracker](https://github.com/yourusername/pdf-template-builder/issues)
- 💬 [Discussions](https://github.com/yourusername/pdf-template-builder/discussions)

---

**Built with ❤️ for document automation**

