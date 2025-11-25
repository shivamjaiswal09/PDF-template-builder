-- =====================================================
-- SECTION LIBRARY MANAGEMENT - SUPABASE SCHEMA
-- Allows users to create custom modules, sections, and fields
-- =====================================================

-- =====================================================
-- MODULES TABLE
-- Custom document types
-- =====================================================

CREATE TABLE IF NOT EXISTS custom_modules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  code VARCHAR(50) NOT NULL UNIQUE,
  description TEXT,
  icon VARCHAR(50),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_custom_modules_active ON custom_modules(is_active) WHERE deleted_at IS NULL;

-- =====================================================
-- SECTION LIBRARY TABLE
-- Reusable sections for templates
-- =====================================================

CREATE TABLE IF NOT EXISTS section_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  code VARCHAR(100) NOT NULL,
  description TEXT,
  
  -- Module association (NULL = global section)
  module_code VARCHAR(50),
  
  -- Section configuration
  layout_type VARCHAR(20) NOT NULL CHECK (layout_type IN ('block', 'table')),
  default_width INTEGER NOT NULL DEFAULT 400,
  default_height INTEGER NOT NULL DEFAULT 150,
  
  -- Visual
  icon VARCHAR(50),
  color VARCHAR(50),
  
  -- Flags
  is_global BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  deleted_at TIMESTAMP WITH TIME ZONE,
  
  -- Constraints
  CONSTRAINT section_library_unique UNIQUE (code, module_code, deleted_at)
);

CREATE INDEX IF NOT EXISTS idx_section_library_module ON section_library(module_code) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_section_library_active ON section_library(is_active) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_section_library_global ON section_library(is_global) WHERE deleted_at IS NULL;

-- =====================================================
-- FIELD REGISTRY TABLE
-- Available fields for sections
-- =====================================================

CREATE TABLE IF NOT EXISTS field_registry (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  section_id UUID REFERENCES section_library(id) ON DELETE CASCADE,
  
  -- Field configuration
  field_key VARCHAR(100) NOT NULL,
  field_label VARCHAR(255) NOT NULL,
  field_type VARCHAR(50) NOT NULL DEFAULT 'text' CHECK (field_type IN ('text', 'number', 'date', 'email', 'phone', 'currency', 'boolean')),
  
  -- Display
  default_visible BOOLEAN DEFAULT true,
  default_font_size INTEGER DEFAULT 12,
  placeholder TEXT,
  
  -- Ordering
  display_order INTEGER DEFAULT 0,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  
  -- Constraints
  CONSTRAINT field_registry_unique UNIQUE (section_id, field_key)
);

CREATE INDEX IF NOT EXISTS idx_field_registry_section ON field_registry(section_id);
CREATE INDEX IF NOT EXISTS idx_field_registry_order ON field_registry(section_id, display_order);

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Update updated_at on custom_modules
CREATE TRIGGER update_custom_modules_updated_at
  BEFORE UPDATE ON custom_modules
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Update updated_at on section_library
CREATE TRIGGER update_section_library_updated_at
  BEFORE UPDATE ON section_library
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Update updated_at on field_registry
CREATE TRIGGER update_field_registry_updated_at
  BEFORE UPDATE ON field_registry
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE custom_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE section_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE field_registry ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations on custom_modules" ON custom_modules FOR ALL USING (true);
CREATE POLICY "Allow all operations on section_library" ON section_library FOR ALL USING (true);
CREATE POLICY "Allow all operations on field_registry" ON field_registry FOR ALL USING (true);

-- =====================================================
-- SEED DATA - Default Modules
-- =====================================================

INSERT INTO custom_modules (name, code, description, icon) VALUES
  ('Invoice', 'Invoice', 'Commercial invoices with GST', '📄'),
  ('Indent', 'Indent', 'Transportation indent requests', '📋'),
  ('ePOD', 'ePOD', 'Electronic proof of delivery', '✅'),
  ('eLR', 'eLR', 'Electronic lorry receipt', '🚚')
ON CONFLICT (code) DO NOTHING;

-- =====================================================
-- VIEWS
-- =====================================================

-- View for active sections with their fields
CREATE OR REPLACE VIEW active_sections_with_fields AS
SELECT 
  s.id,
  s.name,
  s.code,
  s.description,
  s.module_code,
  s.layout_type,
  s.default_width,
  s.default_height,
  s.is_global,
  json_agg(
    json_build_object(
      'fieldKey', f.field_key,
      'fieldLabel', f.field_label,
      'fieldType', f.field_type,
      'defaultVisible', f.default_visible,
      'defaultFontSize', f.default_font_size
    ) ORDER BY f.display_order
  ) FILTER (WHERE f.id IS NOT NULL) as fields
FROM section_library s
LEFT JOIN field_registry f ON f.section_id = s.id
WHERE s.deleted_at IS NULL AND s.is_active = true
GROUP BY s.id, s.name, s.code, s.description, s.module_code, s.layout_type, 
         s.default_width, s.default_height, s.is_global
ORDER BY s.name;

-- =====================================================
-- HELPER FUNCTIONS
-- =====================================================

-- Function to get sections for a specific module
CREATE OR REPLACE FUNCTION get_sections_for_module(module_name VARCHAR)
RETURNS TABLE (
  id UUID,
  name VARCHAR,
  code VARCHAR,
  layout_type VARCHAR,
  default_width INTEGER,
  default_height INTEGER,
  is_global BOOLEAN,
  fields JSONB
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    s.id,
    s.name,
    s.code,
    s.layout_type,
    s.default_width,
    s.default_height,
    s.is_global,
    COALESCE(
      jsonb_agg(
        jsonb_build_object(
          'fieldKey', f.field_key,
          'fieldLabel', f.field_label,
          'fieldType', f.field_type,
          'defaultVisible', f.default_visible,
          'defaultFontSize', f.default_font_size
        ) ORDER BY f.display_order
      ) FILTER (WHERE f.id IS NOT NULL),
      '[]'::jsonb
    ) as fields
  FROM section_library s
  LEFT JOIN field_registry f ON f.section_id = s.id
  WHERE s.deleted_at IS NULL 
    AND s.is_active = true
    AND (s.module_code = module_name OR s.is_global = true)
  GROUP BY s.id, s.name, s.code, s.layout_type, s.default_width, s.default_height, s.is_global
  ORDER BY s.is_global DESC, s.name;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- COMPLETED!
-- =====================================================
-- Run this in Supabase SQL Editor to enable custom section management

