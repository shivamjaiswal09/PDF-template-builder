-- =====================================================
-- PDF TEMPLATE BUILDER - SUPABASE SCHEMA
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- TEMPLATES TABLE
-- Stores all PDF templates
-- =====================================================

CREATE TABLE IF NOT EXISTS pdf_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  module VARCHAR(50) NOT NULL CHECK (module IN ('Invoice', 'Indent', 'ePOD', 'eLR')),
  
  -- Template configuration (JSON)
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  page_config JSONB NOT NULL DEFAULT '{"pageWidth": 794, "pageHeight": 1123}'::jsonb,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  
  -- Soft delete
  deleted_at TIMESTAMP WITH TIME ZONE,
  
  -- Indexes
  CONSTRAINT pdf_templates_name_module_unique UNIQUE (name, module, deleted_at)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_pdf_templates_module ON pdf_templates(module) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_pdf_templates_created_at ON pdf_templates(created_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_pdf_templates_updated_at ON pdf_templates(updated_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_pdf_templates_name ON pdf_templates(name) WHERE deleted_at IS NULL;

-- =====================================================
-- TEMPLATE VERSIONS (Optional - for version history)
-- =====================================================

CREATE TABLE IF NOT EXISTS template_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID NOT NULL REFERENCES pdf_templates(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  
  -- Snapshot of the template at this version
  sections JSONB NOT NULL,
  page_config JSONB NOT NULL,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  created_by VARCHAR(255),
  change_description TEXT,
  
  -- Constraints
  CONSTRAINT template_versions_unique UNIQUE (template_id, version_number)
);

CREATE INDEX IF NOT EXISTS idx_template_versions_template_id ON template_versions(template_id);
CREATE INDEX IF NOT EXISTS idx_template_versions_created_at ON template_versions(created_at DESC);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at
DROP TRIGGER IF EXISTS update_pdf_templates_updated_at ON pdf_templates;
CREATE TRIGGER update_pdf_templates_updated_at
  BEFORE UPDATE ON pdf_templates
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- For multi-user support in the future
-- =====================================================

-- Enable RLS
ALTER TABLE pdf_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_versions ENABLE ROW LEVEL SECURITY;

-- For now, allow all operations (you can restrict this later)
CREATE POLICY "Allow all operations on pdf_templates" ON pdf_templates
  FOR ALL USING (true);

CREATE POLICY "Allow all operations on template_versions" ON template_versions
  FOR ALL USING (true);

-- =====================================================
-- SAMPLE DATA (Optional - for testing)
-- =====================================================

-- Insert a sample invoice template
INSERT INTO pdf_templates (name, module, description, sections, page_config)
VALUES (
  'Standard Invoice',
  'Invoice',
  'Basic invoice template with all standard sections',
  '[
    {
      "id": "section-1",
      "name": "Company Details",
      "x": 40,
      "y": 40,
      "width": 350,
      "height": 120,
      "showHeader": true,
      "showBorder": true,
      "fields": [
        {"fieldKey": "company_name", "aliasLabel": "Company Name", "visible": true, "fontSize": 12},
        {"fieldKey": "company_address", "aliasLabel": "Company Address", "visible": true, "fontSize": 12},
        {"fieldKey": "company_gstin", "aliasLabel": "GSTIN", "visible": true, "fontSize": 12}
      ]
    },
    {
      "id": "section-2",
      "name": "Invoice Header",
      "x": 440,
      "y": 40,
      "width": 300,
      "height": 120,
      "showHeader": true,
      "showBorder": true,
      "fields": [
        {"fieldKey": "invoice_number", "aliasLabel": "Invoice #", "visible": true, "fontSize": 12},
        {"fieldKey": "invoice_date", "aliasLabel": "Date", "visible": true, "fontSize": 12},
        {"fieldKey": "due_date", "aliasLabel": "Due Date", "visible": true, "fontSize": 12}
      ]
    },
    {
      "id": "section-3",
      "name": "Customer Details",
      "x": 40,
      "y": 180,
      "width": 350,
      "height": 150,
      "showHeader": true,
      "showBorder": true,
      "fields": [
        {"fieldKey": "customer_name", "aliasLabel": "Bill To", "visible": true, "fontSize": 12},
        {"fieldKey": "customer_address", "aliasLabel": "Address", "visible": true, "fontSize": 12},
        {"fieldKey": "customer_gstin", "aliasLabel": "GSTIN", "visible": true, "fontSize": 12}
      ]
    }
  ]'::jsonb,
  '{"pageWidth": 794, "pageHeight": 1123}'::jsonb
)
ON CONFLICT (name, module, deleted_at) DO NOTHING;

-- =====================================================
-- VIEWS (Optional - for easier querying)
-- =====================================================

-- View for active templates only
CREATE OR REPLACE VIEW active_templates AS
SELECT 
  id,
  name,
  description,
  module,
  sections,
  page_config,
  created_at,
  updated_at
FROM pdf_templates
WHERE deleted_at IS NULL
ORDER BY updated_at DESC;

-- =====================================================
-- HELPFUL QUERIES
-- =====================================================

-- Get all templates by module
-- SELECT * FROM active_templates WHERE module = 'Invoice';

-- Get template with sections
-- SELECT id, name, module, sections FROM active_templates WHERE id = 'your-uuid';

-- Count templates by module
-- SELECT module, COUNT(*) as count FROM active_templates GROUP BY module;

-- Get recently updated templates
-- SELECT * FROM active_templates ORDER BY updated_at DESC LIMIT 10;

-- Search templates by name
-- SELECT * FROM active_templates WHERE name ILIKE '%invoice%';

-- =====================================================
-- COMPLETED! 
-- =====================================================
-- Run this SQL in your Supabase SQL Editor
-- Then update your .env.local file with your credentials

