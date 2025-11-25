/**
 * PDF TEMPLATE BUILDER - Editor
 * Visual template editor with drag & drop interface
 * 
 * Features:
 * - Module selection (Invoice, Indent, ePOD, eLR)
 * - Section library with module-specific sections
 * - Drag & drop canvas with grid snapping
 * - Properties panel for section customization
 * - Field configuration (aliases, visibility)
 * - Preview mode with sample data
 * - Grid overlay toggle
 */

'use client'

import { useState, useEffect, Suspense } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { LayoutGrid, Table, Save, Eye, Grid3x3, Plus, ArrowLeft, Edit } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

// ==========================================
// MOCK DATA - Works without database!
// ==========================================

const MOCK_SECTIONS = {
  Invoice: [
    {
      id: 'invoice-header',
      name: 'Invoice Header',
      code: 'invoice_header',
      layout_type: 'block' as const,
      default_width: 300,
      default_height: 120,
      default_fields: ['invoice_number', 'invoice_date', 'due_date'],
      is_global: false
    },
    {
      id: 'customer-details',
      name: 'Customer Details',
      code: 'customer_details',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 150,
      default_fields: ['customer_name', 'customer_address', 'customer_gstin'],
      is_global: false
    },
    {
      id: 'line-items',
      name: 'Line Items Table',
      code: 'line_items',
      layout_type: 'table' as const,
      default_width: 700,
      default_height: 250,
      default_fields: ['item_description', 'quantity', 'rate', 'amount'],
      is_global: false
    },
    {
      id: 'gst-summary',
      name: 'GST Summary',
      code: 'gst_summary',
      layout_type: 'block' as const,
      default_width: 400,
      default_height: 120,
      default_fields: ['cgst', 'sgst', 'igst'],
      is_global: false
    },
    {
      id: 'company-details',
      name: 'Company Details',
      code: 'company_details',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 120,
      default_fields: ['company_name', 'company_address', 'company_gstin'],
      is_global: true
    },
    {
      id: 'totals',
      name: 'Totals',
      code: 'totals',
      layout_type: 'block' as const,
      default_width: 400,
      default_height: 120,
      default_fields: ['subtotal', 'tax_amount', 'total_amount'],
      is_global: true
    },
    {
      id: 'payment-terms',
      name: 'Payment Terms',
      code: 'payment_terms',
      layout_type: 'block' as const,
      default_width: 700,
      default_height: 100,
      default_fields: ['payment_method', 'due_date', 'bank_details'],
      is_global: false
    },
    {
      id: 'notes',
      name: 'Notes & Remarks',
      code: 'notes',
      layout_type: 'block' as const,
      default_width: 700,
      default_height: 150,
      default_fields: ['notes', 'terms_conditions'],
      is_global: false
    },
    {
      id: 'shipping-details',
      name: 'Shipping Details',
      code: 'shipping_details',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 150,
      default_fields: ['shipping_address', 'shipping_method', 'tracking_number'],
      is_global: false
    },
    {
      id: 'discount-section',
      name: 'Discounts & Charges',
      code: 'discounts',
      layout_type: 'block' as const,
      default_width: 400,
      default_height: 120,
      default_fields: ['discount_amount', 'discount_percent', 'additional_charges'],
      is_global: false
    }
  ],
  Indent: [
    {
      id: 'indent-details',
      name: 'Indent Details',
      code: 'indent_details',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 150,
      default_fields: ['indent_number', 'indent_date', 'priority'],
      is_global: false
    },
    {
      id: 'route-info',
      name: 'Route Information',
      code: 'route_info',
      layout_type: 'block' as const,
      default_width: 700,
      default_height: 100,
      default_fields: ['origin', 'destination', 'vehicle_type'],
      is_global: false
    },
    {
      id: 'cargo-details',
      name: 'Cargo Details',
      code: 'cargo_details',
      layout_type: 'block' as const,
      default_width: 700,
      default_height: 150,
      default_fields: ['cargo_type', 'weight', 'volume', 'special_instructions'],
      is_global: false
    },
    {
      id: 'pickup-dropoff',
      name: 'Pickup & Drop-off',
      code: 'pickup_dropoff',
      layout_type: 'table' as const,
      default_width: 700,
      default_height: 200,
      default_fields: ['location', 'contact_person', 'phone', 'time_window'],
      is_global: false
    },
    {
      id: 'company-details',
      name: 'Company Details',
      code: 'company_details',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 120,
      default_fields: ['company_name', 'company_address', 'company_gstin'],
      is_global: true
    }
  ],
  ePOD: [
    {
      id: 'pod-info',
      name: 'POD Information',
      code: 'pod_info',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 150,
      default_fields: ['pod_number', 'delivery_date', 'delivery_time'],
      is_global: false
    },
    {
      id: 'delivery-address',
      name: 'Delivery Address',
      code: 'delivery_address',
      layout_type: 'block' as const,
      default_width: 400,
      default_height: 120,
      default_fields: ['delivery_address', 'delivery_contact'],
      is_global: false
    },
    {
      id: 'recipient-info',
      name: 'Recipient Information',
      code: 'recipient_info',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 120,
      default_fields: ['recipient_name', 'recipient_phone', 'recipient_id'],
      is_global: false
    },
    {
      id: 'signature-section',
      name: 'Signature & Stamp',
      code: 'signature',
      layout_type: 'block' as const,
      default_width: 600,
      default_height: 150,
      default_fields: ['signature', 'stamp', 'receiver_name', 'date_time'],
      is_global: false
    },
    {
      id: 'delivery-items',
      name: 'Delivered Items',
      code: 'delivery_items',
      layout_type: 'table' as const,
      default_width: 700,
      default_height: 200,
      default_fields: ['item_description', 'quantity', 'condition', 'remarks'],
      is_global: false
    },
    {
      id: 'company-details',
      name: 'Company Details',
      code: 'company_details',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 120,
      default_fields: ['company_name', 'company_address', 'company_gstin'],
      is_global: true
    }
  ],
  eLR: [
    {
      id: 'lr-details',
      name: 'LR Details',
      code: 'lr_details',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 150,
      default_fields: ['lr_number', 'lr_date'],
      is_global: false
    },
    {
      id: 'consignment-info',
      name: 'Consignment Information',
      code: 'consignment_info',
      layout_type: 'block' as const,
      default_width: 700,
      default_height: 150,
      default_fields: ['consignor', 'consignee', 'weight', 'packages'],
      is_global: false
    },
    {
      id: 'freight-charges',
      name: 'Freight Charges',
      code: 'freight_charges',
      layout_type: 'table' as const,
      default_width: 700,
      default_height: 200,
      default_fields: ['charge_type', 'description', 'amount', 'gst'],
      is_global: false
    },
    {
      id: 'vehicle-details',
      name: 'Vehicle Details',
      code: 'vehicle_details',
      layout_type: 'block' as const,
      default_width: 400,
      default_height: 120,
      default_fields: ['vehicle_number', 'driver_name', 'driver_phone'],
      is_global: false
    },
    {
      id: 'transit-insurance',
      name: 'Transit Insurance',
      code: 'transit_insurance',
      layout_type: 'block' as const,
      default_width: 400,
      default_height: 100,
      default_fields: ['insurance_company', 'policy_number', 'insured_value'],
      is_global: false
    },
    {
      id: 'company-details',
      name: 'Company Details',
      code: 'company_details',
      layout_type: 'block' as const,
      default_width: 350,
      default_height: 120,
      default_fields: ['company_name', 'company_address', 'company_gstin'],
      is_global: true
    }
  ]
}

type ModuleName = 'Invoice' | 'Indent' | 'ePOD' | 'eLR'

interface TemplateSection {
  id: string
  name: string
  x: number
  y: number
  width: number
  height: number
  showHeader: boolean
  showBorder: boolean
  fields: Array<{
    fieldKey: string
    aliasLabel: string
    visible: boolean
    fontSize: number
  }>
}

// ==========================================
// MAIN COMPONENT
// ==========================================

function TemplateEditor() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const templateId = searchParams.get('template')
  const isPreviewMode = searchParams.get('preview') === 'true'
  
  const [moduleName, setModuleName] = useState<ModuleName>('Invoice')
  const [templateName, setTemplateName] = useState('Untitled Template')
  const [sections, setSections] = useState<TemplateSection[]>([])
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null)
  const [showGrid, setShowGrid] = useState(true)
  const [previewMode, setPreviewMode] = useState(isPreviewMode)
  const [draggedSection, setDraggedSection] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [currentTemplateId, setCurrentTemplateId] = useState<string | null>(null)
  const [sectionLibrary, setSectionLibrary] = useState<any[]>([])
  
  // Resize state
  const [resizingSection, setResizingSection] = useState<{ id: string, handle: string, startX: number, startY: number, startWidth: number, startHeight: number, startPosX: number, startPosY: number } | null>(null)

  const selectedSection = sections.find(s => s.id === selectedSectionId)

  // Page dimensions (A4 portrait)
  const pageWidth = 794
  const pageHeight = 1123

  // Load template on mount if template ID exists
  useEffect(() => {
    if (templateId) {
      loadTemplate(templateId)
    }
  }, [templateId])

  // Load section library when module changes
  useEffect(() => {
    loadSectionLibrary()
  }, [moduleName])

  async function loadSectionLibrary() {
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      // Use mock data as fallback
      setSectionLibrary(MOCK_SECTIONS[moduleName] || [])
      return
    }

    try {
      // Load sections from database
      const { data, error } = await supabase
        .rpc('get_sections_for_module', { module_name: moduleName })

      if (error) throw error

      // Transform data to match expected format
      const transformedSections = (data || []).map((s: any) => ({
        id: s.id,
        name: s.name,
        code: s.code,
        layout_type: s.layout_type,
        default_width: s.default_width,
        default_height: s.default_height,
        is_global: s.is_global,
        default_fields: (s.fields || []).map((f: any) => f.fieldKey)
      }))

      setSectionLibrary(transformedSections)
    } catch (error: any) {
      console.error('Error loading section library:', error)
      // Fallback to mock data on error
      setSectionLibrary(MOCK_SECTIONS[moduleName] || [])
      toast.error('Failed to load custom sections, using defaults')
    }
  }

  async function loadTemplate(id: string) {
    setLoading(true)
    
    try {
      // Check if Supabase is configured
      if (!isSupabaseConfigured()) {
        // Load from localStorage
        const saved = localStorage.getItem('pdf-templates')
        if (saved) {
          const templates = JSON.parse(saved)
          const template = templates.find((t: any) => t.id === id)
          
          if (template) {
            setTemplateName(template.name)
            setModuleName(template.module)
            setSections(template.sections || [])
            setCurrentTemplateId(id)
            toast.success('Template loaded!')
          } else {
            toast.error('Template not found')
          }
        }
      } else {
        // Load from Supabase
        const { data, error } = await supabase
          .from('pdf_templates')
          .select('*')
          .eq('id', id)
          .is('deleted_at', null)
          .single()

        if (error) throw error

        if (data) {
          setTemplateName(data.name)
          setModuleName(data.module as ModuleName)
          setSections(data.sections || [])
          setCurrentTemplateId(id)
          toast.success('Template loaded from database!')
        }
      }
    } catch (error: any) {
      console.error('Error loading template:', error)
      toast.error('Failed to load template', {
        description: error.message || 'Please try again.'
      })
    } finally {
      setLoading(false)
    }
  }

  function handleAddSection(librarySection: any) {
    const newSection: TemplateSection = {
      id: `section-${Date.now()}`,
      name: librarySection.name,
      x: 40,
      y: 40 + (sections.length * 30), // Stack sections
      width: librarySection.default_width,
      height: librarySection.default_height,
      showHeader: true,
      showBorder: true,
      fields: librarySection.default_fields.map((key: string) => ({
        fieldKey: key,
        aliasLabel: key.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()),
        visible: true,
        fontSize: 12
      }))
    }

    setSections(prev => [...prev, newSection])
    setSelectedSectionId(newSection.id)
    toast.success(`Added ${librarySection.name}`)
  }

  function handleUpdateSection(sectionId: string, updates: Partial<TemplateSection>) {
    setSections(prev =>
      prev.map(s => (s.id === sectionId ? { ...s, ...updates } : s))
    )
  }

  function handleDeleteSection(sectionId: string) {
    setSections(prev => prev.filter(s => s.id !== sectionId))
    setSelectedSectionId(null)
    toast.success('Section deleted')
  }

  function handleMouseDown(e: React.MouseEvent, sectionId: string) {
    setSelectedSectionId(sectionId)
    setDraggedSection(sectionId)
  }

  function handleResizeStart(e: React.MouseEvent, sectionId: string, handle: string) {
    e.stopPropagation()
    e.preventDefault()
    
    const section = sections.find(s => s.id === sectionId)
    if (!section) return

    setSelectedSectionId(sectionId)
    setResizingSection({
      id: sectionId,
      handle,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: section.width,
      startHeight: section.height,
      startPosX: section.x,
      startPosY: section.y
    })
  }

  function handleMouseMove(e: React.MouseEvent) {
    // Handle resizing
    if (resizingSection) {
      const section = sections.find(s => s.id === resizingSection.id)
      if (!section) return

      const deltaX = e.clientX - resizingSection.startX
      const deltaY = e.clientY - resizingSection.startY
      
      let newWidth = resizingSection.startWidth
      let newHeight = resizingSection.startHeight
      let newX = resizingSection.startPosX
      let newY = resizingSection.startPosY

      const handle = resizingSection.handle
      const minSize = 50 // Minimum section size

      // Handle different resize directions
      if (handle.includes('e')) {
        newWidth = Math.max(minSize, resizingSection.startWidth + deltaX)
      }
      if (handle.includes('w')) {
        newWidth = Math.max(minSize, resizingSection.startWidth - deltaX)
        if (newWidth > minSize) {
          newX = resizingSection.startPosX + deltaX
        }
      }
      if (handle.includes('s')) {
        newHeight = Math.max(minSize, resizingSection.startHeight + deltaY)
      }
      if (handle.includes('n')) {
        newHeight = Math.max(minSize, resizingSection.startHeight - deltaY)
        if (newHeight > minSize) {
          newY = resizingSection.startPosY + deltaY
        }
      }

      // Constrain to page boundaries
      newWidth = Math.min(newWidth, pageWidth - newX)
      newHeight = Math.min(newHeight, pageHeight - newY)
      newX = Math.max(0, Math.min(newX, pageWidth - newWidth))
      newY = Math.max(0, Math.min(newY, pageHeight - newHeight))

      // Snap to grid
      newWidth = Math.round(newWidth / 10) * 10
      newHeight = Math.round(newHeight / 10) * 10
      newX = Math.round(newX / 10) * 10
      newY = Math.round(newY / 10) * 10

      handleUpdateSection(resizingSection.id, { 
        width: newWidth, 
        height: newHeight,
        x: newX,
        y: newY
      })
      return
    }

    // Handle dragging
    if (!draggedSection) return
    
    const section = sections.find(s => s.id === draggedSection)
    if (!section) return

    const canvas = e.currentTarget as HTMLElement
    const rect = canvas.getBoundingClientRect()
    const x = Math.max(0, Math.min(pageWidth - section.width, e.clientX - rect.left - section.width / 2))
    const y = Math.max(0, Math.min(pageHeight - section.height, e.clientY - rect.top - section.height / 2))

    handleUpdateSection(draggedSection, { x: Math.round(x / 10) * 10, y: Math.round(y / 10) * 10 })
  }

  function handleMouseUp() {
    setDraggedSection(null)
    setResizingSection(null)
  }

  async function handleSave() {
    if (!templateName.trim()) {
      toast.error('Please enter a template name')
      return
    }

    if (sections.length === 0) {
      toast.error('Please add at least one section')
      return
    }

    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      // Fallback: Save to localStorage
      const template = {
        name: templateName,
        module: moduleName,
        sections: sections,
        config: { pageWidth, pageHeight }
      }
      
      const saved = localStorage.getItem('pdf-templates') || '[]'
      const templates = JSON.parse(saved)
      
      // Use currentTemplateId if editing existing template
      const useId = currentTemplateId || `template-${Date.now()}`
      const existing = templates.findIndex((t: any) => 
        currentTemplateId ? t.id === currentTemplateId : (t.name === templateName && t.module === moduleName)
      )
      
      const savedTemplate = {
        ...template,
        id: useId,
        createdAt: existing >= 0 ? templates[existing].createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      if (existing >= 0) {
        templates[existing] = savedTemplate
      } else {
        templates.push(savedTemplate)
        setCurrentTemplateId(useId)
      }
      
      localStorage.setItem('pdf-templates', JSON.stringify(templates))
      
      toast.success('Template saved to browser!', {
        description: 'Set up Supabase for permanent storage.'
      })
      return
    }

    // Save to Supabase
    try {
      const templateData = {
        name: templateName,
        module: moduleName,
        sections: sections,
        page_config: { pageWidth, pageHeight }
      }

      // If we have currentTemplateId, update that template
      if (currentTemplateId) {
        const { error } = await supabase
          .from('pdf_templates')
          .update(templateData)
          .eq('id', currentTemplateId)

        if (error) throw error

        toast.success('Template updated!', {
          description: 'Your changes have been saved to the database.'
        })
      } else {
        // Check if template exists (by name and module)
        const { data: existing } = await supabase
          .from('pdf_templates')
          .select('id')
          .eq('name', templateName)
          .eq('module', moduleName)
          .is('deleted_at', null)
          .maybeSingle()

        if (existing) {
          // Update existing template
          const { error } = await supabase
            .from('pdf_templates')
            .update(templateData)
            .eq('id', existing.id)

          if (error) throw error

          setCurrentTemplateId(existing.id)
          toast.success('Template updated!', {
            description: 'Your changes have been saved to the database.'
          })
        } else {
          // Insert new template
          const { data: newTemplate, error } = await supabase
            .from('pdf_templates')
            .insert([templateData])
            .select()
            .single()

          if (error) throw error

          if (newTemplate) {
            setCurrentTemplateId(newTemplate.id)
          }

          toast.success('Template saved!', {
            description: 'Your template has been saved to the database.'
          })
        }
      }
    } catch (error: any) {
      console.error('Error saving template:', error)
      toast.error('Failed to save template', {
        description: error.message || 'Please try again.'
      })
    }
  }

  function handleModuleChange(newModule: ModuleName) {
    if (sections.length > 0) {
      const confirm = window.confirm(
        'Changing module will clear current sections. Continue?'
      )
      if (!confirm) return
    }
    
    setModuleName(newModule)
    setSections([])
    setSelectedSectionId(null)
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Preview Mode Banner */}
      {isPreviewMode && (
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Preview Mode - Read Only</span>
          </div>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => router.push('/editor?template=' + templateId)}
          >
            <Edit className="h-3 w-3 mr-2" />
            Edit Template
          </Button>
        </div>
      )}

      {/* Header */}
      <header className="border-b px-6 py-4 flex items-center justify-between bg-white">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push(isPreviewMode ? '/templates' : '/')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <Input
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              className="text-xl font-semibold border-none p-0 h-auto focus-visible:ring-0"
              placeholder="Template Name"
              disabled={isPreviewMode}
            />
            <p className="text-sm text-muted-foreground">
              {moduleName} Template • {sections.length} sections
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Select value={moduleName} onValueChange={(v) => handleModuleChange(v as ModuleName)} disabled={isPreviewMode}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Invoice">📄 Invoice</SelectItem>
              <SelectItem value="Indent">📋 Indent</SelectItem>
              <SelectItem value="ePOD">✅ ePOD</SelectItem>
              <SelectItem value="eLR">🚚 eLR</SelectItem>
            </SelectContent>
          </Select>

          <Separator orientation="vertical" className="h-8" />

          <Button variant="outline" size="sm" onClick={() => setShowGrid(!showGrid)}>
            <Grid3x3 className="h-4 w-4 mr-2" />
            Grid {showGrid ? 'ON' : 'OFF'}
          </Button>

          {!isPreviewMode && (
            <>
              <Button variant="outline" size="sm" onClick={() => setPreviewMode(!previewMode)}>
                <Eye className="h-4 w-4 mr-2" />
                {previewMode ? 'Edit' : 'Preview'}
              </Button>

              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            </>
          )}
        </div>
      </header>

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-lg font-medium">Loading template...</p>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Section Library (hidden in preview mode) */}
        {!isPreviewMode && (
        <div className="w-64 border-r flex flex-col bg-gray-50">
          <div className="p-4 border-b bg-white">
            <h2 className="font-semibold">Section Library</h2>
            <p className="text-xs text-muted-foreground mt-1">
              Click to add to canvas
            </p>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-2">
              {sectionLibrary.map(section => (
                <Card
                  key={section.id}
                  className="p-3 cursor-pointer hover:bg-accent transition-colors active:scale-95"
                  onClick={() => handleAddSection(section)}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-md bg-primary/10 text-primary">
                      {section.layout_type === 'block' ? (
                        <LayoutGrid className="h-4 w-4" />
                      ) : (
                        <Table className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{section.name}</h3>
                      <div className="flex gap-1 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {section.layout_type}
                        </Badge>
                        {section.is_global && (
                          <Badge variant="secondary" className="text-xs">
                            Global
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {section.default_width}×{section.default_height}px
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
        )}

        {/* Center - Canvas */}
        <div className="flex-1 overflow-auto bg-gray-100 p-8">
          <div
            className="bg-white shadow-lg mx-auto relative"
            style={{ width: pageWidth, height: pageHeight }}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Grid overlay */}
            {showGrid && (
              <svg className="absolute inset-0 pointer-events-none" width={pageWidth} height={pageHeight}>
                {Array.from({ length: Math.floor(pageWidth / 10) }).map((_, i) => (
                  <line key={`v${i}`} x1={i * 10} y1={0} x2={i * 10} y2={pageHeight} stroke="#e5e7eb" strokeWidth="0.5" />
                ))}
                {Array.from({ length: Math.floor(pageHeight / 10) }).map((_, i) => (
                  <line key={`h${i}`} x1={0} y1={i * 10} x2={pageWidth} y2={i * 10} stroke="#e5e7eb" strokeWidth="0.5" />
                ))}
              </svg>
            )}

            {/* Sections */}
            {sections.map(section => (
              <div
                key={section.id}
                className={cn(
                  'absolute border-2 rounded p-2 bg-white transition-all group',
                  !isPreviewMode && 'cursor-move',
                  isPreviewMode && 'cursor-default',
                  selectedSectionId === section.id
                    ? 'border-primary ring-2 ring-primary/20 z-10'
                    : 'border-border hover:border-primary/50',
                  section.showBorder && 'border-solid',
                  !section.showBorder && 'border-dashed'
                )}
                style={{
                  left: section.x,
                  top: section.y,
                  width: section.width,
                  height: section.height
                }}
                onMouseDown={(e) => !isPreviewMode && handleMouseDown(e, section.id)}
              >
                {section.showHeader && (
                  <div className="bg-gray-100 border-b px-2 py-1 -m-2 mb-2">
                    <p className="text-xs font-medium truncate">{section.name}</p>
                  </div>
                )}
                <div className="space-y-1 text-xs overflow-auto">
                  {section.fields.filter(f => f.visible).map((field, idx) => (
                    <div key={idx}>
                      <span className="font-medium">{field.aliasLabel}:</span>{' '}
                      {previewMode ? 'Sample Data' : `{${field.fieldKey}}`}
                    </div>
                  ))}
                </div>

                {/* Resize Handles - Only show when selected and not in preview mode */}
                {selectedSectionId === section.id && !isPreviewMode && (
                  <>
                    {/* Corner handles */}
                    <div
                      className="absolute -top-1 -left-1 w-3 h-3 bg-primary border border-white rounded-full cursor-nw-resize z-20"
                      onMouseDown={(e) => handleResizeStart(e, section.id, 'nw')}
                    />
                    <div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-primary border border-white rounded-full cursor-ne-resize z-20"
                      onMouseDown={(e) => handleResizeStart(e, section.id, 'ne')}
                    />
                    <div
                      className="absolute -bottom-1 -left-1 w-3 h-3 bg-primary border border-white rounded-full cursor-sw-resize z-20"
                      onMouseDown={(e) => handleResizeStart(e, section.id, 'sw')}
                    />
                    <div
                      className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary border border-white rounded-full cursor-se-resize z-20"
                      onMouseDown={(e) => handleResizeStart(e, section.id, 'se')}
                    />

                    {/* Edge handles */}
                    <div
                      className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary border border-white rounded-full cursor-n-resize z-20"
                      onMouseDown={(e) => handleResizeStart(e, section.id, 'n')}
                    />
                    <div
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary border border-white rounded-full cursor-s-resize z-20"
                      onMouseDown={(e) => handleResizeStart(e, section.id, 's')}
                    />
                    <div
                      className="absolute -left-1 top-1/2 -translate-y-1/2 w-3 h-3 bg-primary border border-white rounded-full cursor-w-resize z-20"
                      onMouseDown={(e) => handleResizeStart(e, section.id, 'w')}
                    />
                    <div
                      className="absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-3 bg-primary border border-white rounded-full cursor-e-resize z-20"
                      onMouseDown={(e) => handleResizeStart(e, section.id, 'e')}
                    />
                  </>
                )}
              </div>
            ))}

            {/* Empty state */}
            {sections.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Plus className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-lg font-medium">Click sections to add them</p>
                  <p className="text-sm mt-1">Drag them around to position</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Properties (hidden in preview mode) */}
        {selectedSection && !isPreviewMode ? (
          <div className="w-80 border-l overflow-auto bg-gray-50">
            <div className="p-4 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{selectedSection.name}</h3>
                  <p className="text-xs text-muted-foreground">Section Properties</p>
                </div>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDeleteSection(selectedSection.id)}
                >
                  Delete
                </Button>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3">Position & Size</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">X</Label>
                    <Input
                      type="number"
                      value={selectedSection.x}
                      onChange={(e) => handleUpdateSection(selectedSection.id, { x: parseInt(e.target.value) })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Y</Label>
                    <Input
                      type="number"
                      value={selectedSection.y}
                      onChange={(e) => handleUpdateSection(selectedSection.id, { y: parseInt(e.target.value) })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Width</Label>
                    <Input
                      type="number"
                      value={selectedSection.width}
                      onChange={(e) => handleUpdateSection(selectedSection.id, { width: parseInt(e.target.value) })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Height</Label>
                    <Input
                      type="number"
                      value={selectedSection.height}
                      onChange={(e) => handleUpdateSection(selectedSection.id, { height: parseInt(e.target.value) })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3">Options</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm">Show Header</Label>
                    <Switch
                      checked={selectedSection.showHeader}
                      onCheckedChange={(checked) => handleUpdateSection(selectedSection.id, { showHeader: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-sm">Show Border</Label>
                    <Switch
                      checked={selectedSection.showBorder}
                      onCheckedChange={(checked) => handleUpdateSection(selectedSection.id, { showBorder: checked })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3">Fields ({selectedSection.fields.length})</h4>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-2">
                    {selectedSection.fields.map((field, index) => (
                      <Card key={field.fieldKey} className="p-2">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={field.visible}
                            onCheckedChange={(checked) => {
                              const updatedFields = [...selectedSection.fields]
                              updatedFields[index] = { ...field, visible: checked }
                              handleUpdateSection(selectedSection.id, { fields: updatedFields })
                            }}
                          />
                          <Input
                            value={field.aliasLabel}
                            onChange={(e) => {
                              const updatedFields = [...selectedSection.fields]
                              updatedFields[index] = { ...field, aliasLabel: e.target.value }
                              handleUpdateSection(selectedSection.id, { fields: updatedFields })
                            }}
                            className="flex-1 h-8 text-sm"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 pl-10">
                          {field.fieldKey}
                        </p>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-80 border-l flex items-center justify-center text-muted-foreground p-8 text-center bg-gray-50">
            <div>
              <LayoutGrid className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Select a section to edit</p>
              <p className="text-xs mt-1">Click on any section in the canvas</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Wrap in Suspense for Next.js 14+ requirement with useSearchParams
export default function EditorPage() {
  return (
    <Suspense fallback={
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading editor...</p>
        </div>
      </div>
    }>
      <TemplateEditor />
    </Suspense>
  )
}

