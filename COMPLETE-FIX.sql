-- =====================================================
-- COMPLETE FIX FOR SECTIONS NOT LOADING
-- Run this entire file in Supabase SQL Editor
-- =====================================================

-- PART 1: Update module codes to match custom_modules table
-- =====================================================
UPDATE section_library SET module_code = 'Invoice' WHERE LOWER(module_code) = 'invoice';
UPDATE section_library SET module_code = 'Indent' WHERE LOWER(module_code) = 'indent';
UPDATE section_library SET module_code = 'ePOD' WHERE LOWER(module_code) = 'epod';
UPDATE section_library SET module_code = 'eLR' WHERE LOWER(module_code) = 'elr';

-- PART 2: Update the RPC function to be case-insensitive (as backup)
-- =====================================================
DROP FUNCTION IF EXISTS get_sections_for_module(VARCHAR);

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
    AND (LOWER(s.module_code) = LOWER(module_name) OR s.is_global = true)
  GROUP BY s.id, s.name, s.code, s.layout_type, s.default_width, s.default_height, s.is_global
  ORDER BY s.is_global DESC, s.name;
END;
$$ LANGUAGE plpgsql;

-- PART 3: Verification
-- =====================================================
-- Show sections per module
SELECT 
  module_code,
  COUNT(*) as section_count
FROM section_library
WHERE is_active = true AND deleted_at IS NULL
GROUP BY module_code
ORDER BY module_code;

-- Test each module
SELECT 'Invoice sections:' as test, COUNT(*) as count FROM get_sections_for_module('Invoice');
SELECT 'Indent sections:' as test, COUNT(*) as count FROM get_sections_for_module('Indent');
SELECT 'ePOD sections:' as test, COUNT(*) as count FROM get_sections_for_module('ePOD');
SELECT 'eLR sections:' as test, COUNT(*) as count FROM get_sections_for_module('eLR');

-- Show first 5 sections for Invoice as proof
SELECT name, code, layout_type FROM get_sections_for_module('Invoice') LIMIT 5;

