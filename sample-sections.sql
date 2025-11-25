-- =====================================================
-- SAMPLE SECTIONS FOR PDF TEMPLATE BUILDER
-- Practical sections for Invoice, Indent, ePOD, and eLR modules
-- =====================================================

-- =====================================================
-- INVOICE MODULE SECTIONS
-- =====================================================

-- 1. Company Header (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Company Header',
  'company_header',
  'Company branding with logo, name, address, and contact details',
  'invoice',
  'block',
  800,
  120,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'company_name', 'Company Name', 'text', true, 24, 1 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice'
UNION ALL
SELECT id, 'company_logo', 'Company Logo', 'text', true, 12, 2 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice'
UNION ALL
SELECT id, 'address_line1', 'Address Line 1', 'text', true, 11, 3 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice'
UNION ALL
SELECT id, 'address_line2', 'Address Line 2', 'text', true, 11, 4 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice'
UNION ALL
SELECT id, 'city_state_zip', 'City, State, ZIP', 'text', true, 11, 5 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice'
UNION ALL
SELECT id, 'phone', 'Phone', 'phone', true, 11, 6 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice'
UNION ALL
SELECT id, 'email', 'Email', 'email', true, 11, 7 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice'
UNION ALL
SELECT id, 'website', 'Website', 'text', true, 11, 8 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice'
UNION ALL
SELECT id, 'gst_number', 'GST Number', 'text', true, 11, 9 FROM section_library WHERE code = 'company_header' AND module_code = 'invoice';

-- 2. Invoice Details (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Invoice Details',
  'invoice_details',
  'Invoice number, date, due date, and reference information',
  'invoice',
  'block',
  400,
  100,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'invoice_number', 'Invoice Number', 'text', true, 14, 1 FROM section_library WHERE code = 'invoice_details' AND module_code = 'invoice'
UNION ALL
SELECT id, 'invoice_date', 'Invoice Date', 'date', true, 12, 2 FROM section_library WHERE code = 'invoice_details' AND module_code = 'invoice'
UNION ALL
SELECT id, 'due_date', 'Due Date', 'date', true, 12, 3 FROM section_library WHERE code = 'invoice_details' AND module_code = 'invoice'
UNION ALL
SELECT id, 'po_number', 'PO Number', 'text', true, 12, 4 FROM section_library WHERE code = 'invoice_details' AND module_code = 'invoice'
UNION ALL
SELECT id, 'customer_id', 'Customer ID', 'text', true, 12, 5 FROM section_library WHERE code = 'invoice_details' AND module_code = 'invoice';

-- 3. Bill To / Ship To (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Bill To / Ship To',
  'bill_ship_to',
  'Customer billing and shipping addresses',
  'invoice',
  'block',
  800,
  150,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'bill_to_name', 'Bill To Name', 'text', true, 13, 1 FROM section_library WHERE code = 'bill_ship_to' AND module_code = 'invoice'
UNION ALL
SELECT id, 'bill_to_address', 'Bill To Address', 'text', true, 11, 2 FROM section_library WHERE code = 'bill_ship_to' AND module_code = 'invoice'
UNION ALL
SELECT id, 'bill_to_city', 'Bill To City', 'text', true, 11, 3 FROM section_library WHERE code = 'bill_ship_to' AND module_code = 'invoice'
UNION ALL
SELECT id, 'bill_to_phone', 'Bill To Phone', 'phone', true, 11, 4 FROM section_library WHERE code = 'bill_ship_to' AND module_code = 'invoice'
UNION ALL
SELECT id, 'ship_to_name', 'Ship To Name', 'text', true, 13, 5 FROM section_library WHERE code = 'bill_ship_to' AND module_code = 'invoice'
UNION ALL
SELECT id, 'ship_to_address', 'Ship To Address', 'text', true, 11, 6 FROM section_library WHERE code = 'bill_ship_to' AND module_code = 'invoice'
UNION ALL
SELECT id, 'ship_to_city', 'Ship To City', 'text', true, 11, 7 FROM section_library WHERE code = 'bill_ship_to' AND module_code = 'invoice'
UNION ALL
SELECT id, 'ship_to_phone', 'Ship To Phone', 'phone', true, 11, 8 FROM section_library WHERE code = 'bill_ship_to' AND module_code = 'invoice';

-- 4. Line Items Table (Table)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Line Items',
  'line_items',
  'Itemized list of products/services with pricing',
  'invoice',
  'table',
  800,
  200,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'item_number', '#', 'number', true, 11, 1 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'item_description', 'Description', 'text', true, 11, 2 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'hsn_sac', 'HSN/SAC', 'text', true, 11, 3 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'quantity', 'Quantity', 'number', true, 11, 4 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'unit', 'Unit', 'text', true, 11, 5 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'rate', 'Rate', 'currency', true, 11, 6 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'discount', 'Discount', 'currency', true, 11, 7 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'taxable_amount', 'Taxable Amount', 'currency', true, 11, 8 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'gst_rate', 'GST %', 'number', true, 11, 9 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'gst_amount', 'GST Amount', 'currency', true, 11, 10 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice'
UNION ALL
SELECT id, 'total', 'Total', 'currency', true, 11, 11 FROM section_library WHERE code = 'line_items' AND module_code = 'invoice';

-- 5. Tax Summary (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Tax Summary',
  'tax_summary',
  'GST breakdown and tax calculations',
  'invoice',
  'block',
  400,
  120,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'subtotal', 'Subtotal', 'currency', true, 12, 1 FROM section_library WHERE code = 'tax_summary' AND module_code = 'invoice'
UNION ALL
SELECT id, 'cgst', 'CGST', 'currency', true, 12, 2 FROM section_library WHERE code = 'tax_summary' AND module_code = 'invoice'
UNION ALL
SELECT id, 'sgst', 'SGST', 'currency', true, 12, 3 FROM section_library WHERE code = 'tax_summary' AND module_code = 'invoice'
UNION ALL
SELECT id, 'igst', 'IGST', 'currency', true, 12, 4 FROM section_library WHERE code = 'tax_summary' AND module_code = 'invoice'
UNION ALL
SELECT id, 'total_tax', 'Total Tax', 'currency', true, 12, 5 FROM section_library WHERE code = 'tax_summary' AND module_code = 'invoice'
UNION ALL
SELECT id, 'grand_total', 'Grand Total', 'currency', true, 14, 6 FROM section_library WHERE code = 'tax_summary' AND module_code = 'invoice'
UNION ALL
SELECT id, 'amount_in_words', 'Amount in Words', 'text', true, 11, 7 FROM section_library WHERE code = 'tax_summary' AND module_code = 'invoice';

-- 6. Payment Terms (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Payment Terms',
  'payment_terms',
  'Bank details and payment instructions',
  'invoice',
  'block',
  800,
  100,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'bank_name', 'Bank Name', 'text', true, 11, 1 FROM section_library WHERE code = 'payment_terms' AND module_code = 'invoice'
UNION ALL
SELECT id, 'account_number', 'Account Number', 'text', true, 11, 2 FROM section_library WHERE code = 'payment_terms' AND module_code = 'invoice'
UNION ALL
SELECT id, 'ifsc_code', 'IFSC Code', 'text', true, 11, 3 FROM section_library WHERE code = 'payment_terms' AND module_code = 'invoice'
UNION ALL
SELECT id, 'payment_terms_text', 'Payment Terms', 'text', true, 11, 4 FROM section_library WHERE code = 'payment_terms' AND module_code = 'invoice'
UNION ALL
SELECT id, 'notes', 'Notes', 'text', true, 10, 5 FROM section_library WHERE code = 'payment_terms' AND module_code = 'invoice';

-- =====================================================
-- INDENT MODULE SECTIONS
-- =====================================================

-- 7. Indent Header (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Indent Header',
  'indent_header',
  'Indent request information and priority',
  'indent',
  'block',
  800,
  100,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'indent_number', 'Indent Number', 'text', true, 14, 1 FROM section_library WHERE code = 'indent_header' AND module_code = 'indent'
UNION ALL
SELECT id, 'indent_date', 'Indent Date', 'date', true, 12, 2 FROM section_library WHERE code = 'indent_header' AND module_code = 'indent'
UNION ALL
SELECT id, 'priority', 'Priority', 'text', true, 12, 3 FROM section_library WHERE code = 'indent_header' AND module_code = 'indent'
UNION ALL
SELECT id, 'requested_by', 'Requested By', 'text', true, 12, 4 FROM section_library WHERE code = 'indent_header' AND module_code = 'indent'
UNION ALL
SELECT id, 'department', 'Department', 'text', true, 12, 5 FROM section_library WHERE code = 'indent_header' AND module_code = 'indent';

-- 8. Route Information (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Route Information',
  'route_info',
  'Pick-up and delivery locations with distances',
  'indent',
  'block',
  800,
  120,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'pickup_location', 'Pickup Location', 'text', true, 12, 1 FROM section_library WHERE code = 'route_info' AND module_code = 'indent'
UNION ALL
SELECT id, 'pickup_address', 'Pickup Address', 'text', true, 11, 2 FROM section_library WHERE code = 'route_info' AND module_code = 'indent'
UNION ALL
SELECT id, 'pickup_contact', 'Pickup Contact', 'phone', true, 11, 3 FROM section_library WHERE code = 'route_info' AND module_code = 'indent'
UNION ALL
SELECT id, 'delivery_location', 'Delivery Location', 'text', true, 12, 4 FROM section_library WHERE code = 'route_info' AND module_code = 'indent'
UNION ALL
SELECT id, 'delivery_address', 'Delivery Address', 'text', true, 11, 5 FROM section_library WHERE code = 'route_info' AND module_code = 'indent'
UNION ALL
SELECT id, 'delivery_contact', 'Delivery Contact', 'phone', true, 11, 6 FROM section_library WHERE code = 'route_info' AND module_code = 'indent'
UNION ALL
SELECT id, 'distance_km', 'Distance (KM)', 'number', true, 11, 7 FROM section_library WHERE code = 'route_info' AND module_code = 'indent'
UNION ALL
SELECT id, 'estimated_duration', 'Est. Duration', 'text', true, 11, 8 FROM section_library WHERE code = 'route_info' AND module_code = 'indent';

-- 9. Vehicle Requirements (Table)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Vehicle Requirements',
  'vehicle_requirements',
  'Required vehicles with specifications',
  'indent',
  'table',
  800,
  150,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'vehicle_type', 'Vehicle Type', 'text', true, 11, 1 FROM section_library WHERE code = 'vehicle_requirements' AND module_code = 'indent'
UNION ALL
SELECT id, 'capacity', 'Capacity', 'text', true, 11, 2 FROM section_library WHERE code = 'vehicle_requirements' AND module_code = 'indent'
UNION ALL
SELECT id, 'quantity_needed', 'Qty Needed', 'number', true, 11, 3 FROM section_library WHERE code = 'vehicle_requirements' AND module_code = 'indent'
UNION ALL
SELECT id, 'loading_date', 'Loading Date', 'date', true, 11, 4 FROM section_library WHERE code = 'vehicle_requirements' AND module_code = 'indent'
UNION ALL
SELECT id, 'special_requirements', 'Special Requirements', 'text', true, 11, 5 FROM section_library WHERE code = 'vehicle_requirements' AND module_code = 'indent';

-- =====================================================
-- ePOD MODULE SECTIONS
-- =====================================================

-- 10. POD Header (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'POD Header',
  'pod_header',
  'Proof of delivery document information',
  'epod',
  'block',
  800,
  100,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'pod_number', 'POD Number', 'text', true, 14, 1 FROM section_library WHERE code = 'pod_header' AND module_code = 'epod'
UNION ALL
SELECT id, 'delivery_date', 'Delivery Date', 'date', true, 12, 2 FROM section_library WHERE code = 'pod_header' AND module_code = 'epod'
UNION ALL
SELECT id, 'invoice_reference', 'Invoice Reference', 'text', true, 12, 3 FROM section_library WHERE code = 'pod_header' AND module_code = 'epod'
UNION ALL
SELECT id, 'lr_number', 'LR Number', 'text', true, 12, 4 FROM section_library WHERE code = 'pod_header' AND module_code = 'epod'
UNION ALL
SELECT id, 'vehicle_number', 'Vehicle Number', 'text', true, 12, 5 FROM section_library WHERE code = 'pod_header' AND module_code = 'epod';

-- 11. Delivery Details (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Delivery Details',
  'delivery_details',
  'Recipient and delivery location information',
  'epod',
  'block',
  800,
  120,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'recipient_name', 'Recipient Name', 'text', true, 12, 1 FROM section_library WHERE code = 'delivery_details' AND module_code = 'epod'
UNION ALL
SELECT id, 'recipient_designation', 'Designation', 'text', true, 11, 2 FROM section_library WHERE code = 'delivery_details' AND module_code = 'epod'
UNION ALL
SELECT id, 'delivery_address', 'Delivery Address', 'text', true, 11, 3 FROM section_library WHERE code = 'delivery_details' AND module_code = 'epod'
UNION ALL
SELECT id, 'delivery_time', 'Delivery Time', 'text', true, 11, 4 FROM section_library WHERE code = 'delivery_details' AND module_code = 'epod'
UNION ALL
SELECT id, 'contact_number', 'Contact Number', 'phone', true, 11, 5 FROM section_library WHERE code = 'delivery_details' AND module_code = 'epod';

-- 12. Items Delivered (Table)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Items Delivered',
  'items_delivered',
  'List of delivered items with condition status',
  'epod',
  'table',
  800,
  180,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'item_number', '#', 'number', true, 11, 1 FROM section_library WHERE code = 'items_delivered' AND module_code = 'epod'
UNION ALL
SELECT id, 'description', 'Description', 'text', true, 11, 2 FROM section_library WHERE code = 'items_delivered' AND module_code = 'epod'
UNION ALL
SELECT id, 'quantity_ordered', 'Qty Ordered', 'number', true, 11, 3 FROM section_library WHERE code = 'items_delivered' AND module_code = 'epod'
UNION ALL
SELECT id, 'quantity_delivered', 'Qty Delivered', 'number', true, 11, 4 FROM section_library WHERE code = 'items_delivered' AND module_code = 'epod'
UNION ALL
SELECT id, 'condition', 'Condition', 'text', true, 11, 5 FROM section_library WHERE code = 'items_delivered' AND module_code = 'epod'
UNION ALL
SELECT id, 'remarks', 'Remarks', 'text', true, 11, 6 FROM section_library WHERE code = 'items_delivered' AND module_code = 'epod';

-- 13. Signature Section (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Signature Section',
  'signature_section',
  'Signature capture and verification',
  'epod',
  'block',
  800,
  150,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'recipient_signature', 'Recipient Signature', 'text', true, 11, 1 FROM section_library WHERE code = 'signature_section' AND module_code = 'epod'
UNION ALL
SELECT id, 'signature_timestamp', 'Signature Time', 'date', true, 10, 2 FROM section_library WHERE code = 'signature_section' AND module_code = 'epod'
UNION ALL
SELECT id, 'delivery_person_name', 'Delivered By', 'text', true, 11, 3 FROM section_library WHERE code = 'signature_section' AND module_code = 'epod'
UNION ALL
SELECT id, 'delivery_person_id', 'Driver ID', 'text', true, 11, 4 FROM section_library WHERE code = 'signature_section' AND module_code = 'epod'
UNION ALL
SELECT id, 'verification_status', 'Verification Status', 'text', true, 11, 5 FROM section_library WHERE code = 'signature_section' AND module_code = 'epod';

-- =====================================================
-- eLR MODULE SECTIONS
-- =====================================================

-- 14. LR Header (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'LR Header',
  'lr_header',
  'Lorry receipt document information',
  'elr',
  'block',
  800,
  100,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'lr_number', 'LR Number', 'text', true, 14, 1 FROM section_library WHERE code = 'lr_header' AND module_code = 'elr'
UNION ALL
SELECT id, 'lr_date', 'LR Date', 'date', true, 12, 2 FROM section_library WHERE code = 'lr_header' AND module_code = 'elr'
UNION ALL
SELECT id, 'transporter_name', 'Transporter Name', 'text', true, 12, 3 FROM section_library WHERE code = 'lr_header' AND module_code = 'elr'
UNION ALL
SELECT id, 'gst_number', 'GST Number', 'text', true, 11, 4 FROM section_library WHERE code = 'lr_header' AND module_code = 'elr'
UNION ALL
SELECT id, 'consignment_note', 'Consignment Note', 'text', true, 11, 5 FROM section_library WHERE code = 'lr_header' AND module_code = 'elr';

-- 15. Consignor & Consignee (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Consignor & Consignee',
  'consignor_consignee',
  'Sender and receiver information',
  'elr',
  'block',
  800,
  140,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'consignor_name', 'Consignor Name', 'text', true, 12, 1 FROM section_library WHERE code = 'consignor_consignee' AND module_code = 'elr'
UNION ALL
SELECT id, 'consignor_address', 'Consignor Address', 'text', true, 11, 2 FROM section_library WHERE code = 'consignor_consignee' AND module_code = 'elr'
UNION ALL
SELECT id, 'consignor_gst', 'Consignor GST', 'text', true, 11, 3 FROM section_library WHERE code = 'consignor_consignee' AND module_code = 'elr'
UNION ALL
SELECT id, 'consignor_phone', 'Consignor Phone', 'phone', true, 11, 4 FROM section_library WHERE code = 'consignor_consignee' AND module_code = 'elr'
UNION ALL
SELECT id, 'consignee_name', 'Consignee Name', 'text', true, 12, 5 FROM section_library WHERE code = 'consignor_consignee' AND module_code = 'elr'
UNION ALL
SELECT id, 'consignee_address', 'Consignee Address', 'text', true, 11, 6 FROM section_library WHERE code = 'consignor_consignee' AND module_code = 'elr'
UNION ALL
SELECT id, 'consignee_gst', 'Consignee GST', 'text', true, 11, 7 FROM section_library WHERE code = 'consignor_consignee' AND module_code = 'elr'
UNION ALL
SELECT id, 'consignee_phone', 'Consignee Phone', 'phone', true, 11, 8 FROM section_library WHERE code = 'consignor_consignee' AND module_code = 'elr';

-- 16. Transport Details (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Transport Details',
  'transport_details',
  'Vehicle and driver information',
  'elr',
  'block',
  800,
  100,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'vehicle_number', 'Vehicle Number', 'text', true, 12, 1 FROM section_library WHERE code = 'transport_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'driver_name', 'Driver Name', 'text', true, 12, 2 FROM section_library WHERE code = 'transport_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'driver_license', 'Driver License', 'text', true, 11, 3 FROM section_library WHERE code = 'transport_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'driver_phone', 'Driver Phone', 'phone', true, 11, 4 FROM section_library WHERE code = 'transport_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'from_location', 'From', 'text', true, 11, 5 FROM section_library WHERE code = 'transport_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'to_location', 'To', 'text', true, 11, 6 FROM section_library WHERE code = 'transport_details' AND module_code = 'elr';

-- 17. Consignment Details (Table)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Consignment Details',
  'consignment_details',
  'Package details with weight and dimensions',
  'elr',
  'table',
  800,
  180,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'package_number', '#', 'number', true, 11, 1 FROM section_library WHERE code = 'consignment_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'description', 'Description', 'text', true, 11, 2 FROM section_library WHERE code = 'consignment_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'number_of_packages', 'No. of Packages', 'number', true, 11, 3 FROM section_library WHERE code = 'consignment_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'weight', 'Weight (KG)', 'number', true, 11, 4 FROM section_library WHERE code = 'consignment_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'dimensions', 'Dimensions', 'text', true, 11, 5 FROM section_library WHERE code = 'consignment_details' AND module_code = 'elr'
UNION ALL
SELECT id, 'value', 'Value', 'currency', true, 11, 6 FROM section_library WHERE code = 'consignment_details' AND module_code = 'elr';

-- 18. Freight Charges (Table)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'Freight Charges',
  'freight_charges',
  'Detailed breakdown of freight and other charges',
  'elr',
  'table',
  800,
  150,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'charge_type', 'Charge Type', 'text', true, 11, 1 FROM section_library WHERE code = 'freight_charges' AND module_code = 'elr'
UNION ALL
SELECT id, 'hsn_sac', 'HSN/SAC', 'text', true, 11, 2 FROM section_library WHERE code = 'freight_charges' AND module_code = 'elr'
UNION ALL
SELECT id, 'amount', 'Amount', 'currency', true, 11, 3 FROM section_library WHERE code = 'freight_charges' AND module_code = 'elr'
UNION ALL
SELECT id, 'gst_rate', 'GST %', 'number', true, 11, 4 FROM section_library WHERE code = 'freight_charges' AND module_code = 'elr'
UNION ALL
SELECT id, 'gst_amount', 'GST Amount', 'currency', true, 11, 5 FROM section_library WHERE code = 'freight_charges' AND module_code = 'elr'
UNION ALL
SELECT id, 'total', 'Total', 'currency', true, 11, 6 FROM section_library WHERE code = 'freight_charges' AND module_code = 'elr';

-- 19. LR Total Summary (Block)
INSERT INTO section_library (name, code, description, module_code, layout_type, default_width, default_height, is_global)
VALUES (
  'LR Total Summary',
  'lr_total_summary',
  'Total freight charges summary',
  'elr',
  'block',
  400,
  100,
  false
) ON CONFLICT (code, module_code, deleted_at) DO NOTHING;

INSERT INTO field_registry (section_id, field_key, field_label, field_type, default_visible, default_font_size, display_order)
SELECT id, 'total_freight', 'Total Freight', 'currency', true, 12, 1 FROM section_library WHERE code = 'lr_total_summary' AND module_code = 'elr'
UNION ALL
SELECT id, 'total_gst', 'Total GST', 'currency', true, 12, 2 FROM section_library WHERE code = 'lr_total_summary' AND module_code = 'elr'
UNION ALL
SELECT id, 'grand_total', 'Grand Total', 'currency', true, 14, 3 FROM section_library WHERE code = 'lr_total_summary' AND module_code = 'elr'
UNION ALL
SELECT id, 'amount_in_words', 'Amount in Words', 'text', true, 11, 4 FROM section_library WHERE code = 'lr_total_summary' AND module_code = 'elr';

-- =====================================================
-- COMPLETION MESSAGE
-- =====================================================
SELECT 
  COUNT(DISTINCT sl.module_code) as modules_count,
  COUNT(DISTINCT sl.id) as sections_count,
  COUNT(fr.id) as fields_count
FROM section_library sl
LEFT JOIN field_registry fr ON sl.id = fr.section_id
WHERE sl.deleted_at IS NULL;

