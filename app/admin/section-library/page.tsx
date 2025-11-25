'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Plus, Edit, Trash2, Save, ArrowLeft, LayoutGrid, Table as TableIcon, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { toast } from 'sonner'

interface Module {
  id: string
  name: string
  code: string
  description?: string
  icon?: string
}

interface Field {
  id?: string
  field_key: string
  field_label: string
  field_type: string
  default_visible: boolean
  default_font_size: number
  display_order: number
}

interface Section {
  id?: string
  name: string
  code: string
  description?: string
  module_code: string | null
  layout_type: 'block' | 'table'
  default_width: number
  default_height: number
  is_global: boolean
  fields?: Field[]
}

export default function SectionLibraryManager() {
  const router = useRouter()
  const [modules, setModules] = useState<Module[]>([])
  const [sections, setSections] = useState<Section[]>([])
  const [selectedModule, setSelectedModule] = useState<string>('all')
  const [showModuleDialog, setShowModuleDialog] = useState(false)
  const [showSectionDialog, setShowSectionDialog] = useState(false)
  const [editingSection, setEditingSection] = useState<Section | null>(null)
  const [loading, setLoading] = useState(true)

  // New Module Form
  const [newModule, setNewModule] = useState({ name: '', code: '', description: '', icon: '📄' })
  
  // New Section Form
  const [newSection, setNewSection] = useState<Section>({
    name: '',
    code: '',
    description: '',
    module_code: null,
    layout_type: 'block',
    default_width: 400,
    default_height: 150,
    is_global: false,
    fields: []
  })

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      toast.error('Supabase not configured', {
        description: 'Please set up Supabase to use this feature.'
      })
      return
    }
    loadData()
  }, [])

  async function loadData() {
    setLoading(true)
    try {
      // Load modules
      const { data: modulesData, error: modulesError } = await supabase
        .from('custom_modules')
        .select('*')
        .is('deleted_at', null)
        .eq('is_active', true)
        .order('name')

      if (modulesError) throw modulesError
      setModules(modulesData || [])

      // Load sections with fields
      const { data: sectionsData, error: sectionsError } = await supabase
        .from('section_library')
        .select(`
          *,
          field_registry (
            id,
            field_key,
            field_label,
            field_type,
            default_visible,
            default_font_size,
            display_order
          )
        `)
        .is('deleted_at', null)
        .eq('is_active', true)
        .order('name')

      if (sectionsError) throw sectionsError
      
      setSections(sectionsData?.map((s: any) => ({
        ...s,
        fields: s.field_registry || []
      })) || [])

    } catch (error: any) {
      console.error('Error loading data:', error)
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  async function handleCreateModule() {
    if (!newModule.name || !newModule.code) {
      toast.error('Please fill in all fields')
      return
    }

    try {
      const { error } = await supabase
        .from('custom_modules')
        .insert([newModule])

      if (error) throw error

      toast.success('Module created!')
      setShowModuleDialog(false)
      setNewModule({ name: '', code: '', description: '', icon: '📄' })
      loadData()
    } catch (error: any) {
      console.error('Error creating module:', error)
      toast.error('Failed to create module', {
        description: error.message
      })
    }
  }

  async function handleDeleteModule(id: string) {
    if (!confirm('Delete this module? Associated sections will remain but be unlinked.')) return

    try {
      const { error } = await supabase
        .from('custom_modules')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', id)

      if (error) throw error

      toast.success('Module deleted')
      loadData()
    } catch (error: any) {
      console.error('Error deleting module:', error)
      toast.error('Failed to delete module')
    }
  }

  async function handleCreateSection() {
    if (!newSection.name || !newSection.code) {
      toast.error('Please fill in required fields')
      return
    }

    if (!newSection.fields || newSection.fields.length === 0) {
      toast.error('Please add at least one field')
      return
    }

    try {
      // Insert section
      const { data: sectionData, error: sectionError } = await supabase
        .from('section_library')
        .insert([{
          name: newSection.name,
          code: newSection.code,
          description: newSection.description,
          module_code: newSection.module_code,
          layout_type: newSection.layout_type,
          default_width: newSection.default_width,
          default_height: newSection.default_height,
          is_global: newSection.is_global
        }])
        .select()
        .single()

      if (sectionError) throw sectionError

      // Insert fields
      const fieldsToInsert = newSection.fields.map((f, index) => ({
        section_id: sectionData.id,
        field_key: f.field_key,
        field_label: f.field_label,
        field_type: f.field_type || 'text',
        default_visible: f.default_visible ?? true,
        default_font_size: f.default_font_size || 12,
        display_order: index
      }))

      const { error: fieldsError } = await supabase
        .from('field_registry')
        .insert(fieldsToInsert)

      if (fieldsError) throw fieldsError

      toast.success('Section created!')
      setShowSectionDialog(false)
      setNewSection({
        name: '',
        code: '',
        description: '',
        module_code: null,
        layout_type: 'block',
        default_width: 400,
        default_height: 150,
        is_global: false,
        fields: []
      })
      loadData()
    } catch (error: any) {
      console.error('Error creating section:', error)
      toast.error('Failed to create section', {
        description: error.message
      })
    }
  }

  async function handleDeleteSection(id: string) {
    if (!confirm('Delete this section? It will be removed from all templates.')) return

    try {
      const { error } = await supabase
        .from('section_library')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', id)

      if (error) throw error

      toast.success('Section deleted')
      loadData()
    } catch (error: any) {
      console.error('Error deleting section:', error)
      toast.error('Failed to delete section')
    }
  }

  function addField() {
    setNewSection({
      ...newSection,
      fields: [
        ...(newSection.fields || []),
        {
          field_key: '',
          field_label: '',
          field_type: 'text',
          default_visible: true,
          default_font_size: 12,
          display_order: (newSection.fields?.length || 0)
        }
      ]
    })
  }

  function updateField(index: number, updates: Partial<Field>) {
    const updatedFields = [...(newSection.fields || [])]
    updatedFields[index] = { ...updatedFields[index], ...updates }
    setNewSection({ ...newSection, fields: updatedFields })
  }

  function removeField(index: number) {
    setNewSection({
      ...newSection,
      fields: newSection.fields?.filter((_, i) => i !== index)
    })
  }

  const filteredSections = sections.filter(s => 
    selectedModule === 'all' || s.module_code === selectedModule || s.is_global
  )

  if (!isSupabaseConfigured()) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Supabase Required</CardTitle>
            <CardDescription>
              This feature requires Supabase database to be configured.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push('/')}>Go Back</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Section Library Manager</h1>
                <p className="text-sm text-muted-foreground">
                  Create and manage custom modules, sections, and fields
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Dialog open={showModuleDialog} onOpenChange={setShowModuleDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    New Module
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Module</DialogTitle>
                    <DialogDescription>
                      Add a new document type to your system
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label>Module Name *</Label>
                      <Input
                        placeholder="e.g., Purchase Order"
                        value={newModule.name}
                        onChange={(e) => setNewModule({ ...newModule, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Module Code * (unique)</Label>
                      <Input
                        placeholder="e.g., PurchaseOrder"
                        value={newModule.code}
                        onChange={(e) => setNewModule({ ...newModule, code: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Input
                        placeholder="Brief description"
                        value={newModule.description}
                        onChange={(e) => setNewModule({ ...newModule, description: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Icon (emoji)</Label>
                      <Input
                        placeholder="📄"
                        value={newModule.icon}
                        onChange={(e) => setNewModule({ ...newModule, icon: e.target.value })}
                        maxLength={2}
                      />
                    </div>
                    <Button onClick={handleCreateModule} className="w-full">
                      Create Module
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={showSectionDialog} onOpenChange={setShowSectionDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Section
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Section</DialogTitle>
                    <DialogDescription>
                      Define a reusable section with custom fields
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-6">
                    {/* Basic Info */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Section Name *</Label>
                          <Input
                            placeholder="e.g., Shipping Address"
                            value={newSection.name}
                            onChange={(e) => setNewSection({ ...newSection, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Section Code * (unique)</Label>
                          <Input
                            placeholder="e.g., shipping_address"
                            value={newSection.code}
                            onChange={(e) => setNewSection({ ...newSection, code: e.target.value })}
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Input
                          placeholder="Brief description"
                          value={newSection.description || ''}
                          onChange={(e) => setNewSection({ ...newSection, description: e.target.value })}
                        />
                      </div>
                    </div>

                    <Separator />

                    {/* Configuration */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Configuration</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Module</Label>
                          <Select
                            value={newSection.module_code || 'none'}
                            onValueChange={(v) => setNewSection({ ...newSection, module_code: v === 'none' ? null : v })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">No specific module</SelectItem>
                              {modules.map(m => (
                                <SelectItem key={m.id} value={m.code}>
                                  {m.icon} {m.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Layout Type</Label>
                          <Select
                            value={newSection.layout_type}
                            onValueChange={(v: 'block' | 'table') => setNewSection({ ...newSection, layout_type: v })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="block">Block (Simple fields)</SelectItem>
                              <SelectItem value="table">Table (Tabular data)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Default Width (px)</Label>
                          <Input
                            type="number"
                            value={newSection.default_width}
                            onChange={(e) => setNewSection({ ...newSection, default_width: parseInt(e.target.value) })}
                          />
                        </div>
                        <div>
                          <Label>Default Height (px)</Label>
                          <Input
                            type="number"
                            value={newSection.default_height}
                            onChange={(e) => setNewSection({ ...newSection, default_height: parseInt(e.target.value) })}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={newSection.is_global}
                          onCheckedChange={(checked) => setNewSection({ ...newSection, is_global: checked })}
                        />
                        <Label>Global Section (available for all modules)</Label>
                      </div>
                    </div>

                    <Separator />

                    {/* Fields */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">Fields ({newSection.fields?.length || 0})</h3>
                        <Button size="sm" onClick={addField}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Field
                        </Button>
                      </div>

                      {newSection.fields && newSection.fields.length > 0 ? (
                        <div className="space-y-3">
                          {newSection.fields.map((field, index) => (
                            <Card key={index}>
                              <CardContent className="p-4">
                                <div className="grid grid-cols-4 gap-3">
                                  <div>
                                    <Label className="text-xs">Field Key *</Label>
                                    <Input
                                      placeholder="field_name"
                                      value={field.field_key}
                                      onChange={(e) => updateField(index, { field_key: e.target.value })}
                                      className="h-8"
                                    />
                                  </div>
                                  <div>
                                    <Label className="text-xs">Field Label *</Label>
                                    <Input
                                      placeholder="Field Name"
                                      value={field.field_label}
                                      onChange={(e) => updateField(index, { field_label: e.target.value })}
                                      className="h-8"
                                    />
                                  </div>
                                  <div>
                                    <Label className="text-xs">Type</Label>
                                    <Select
                                      value={field.field_type}
                                      onValueChange={(v) => updateField(index, { field_type: v })}
                                    >
                                      <SelectTrigger className="h-8">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="text">Text</SelectItem>
                                        <SelectItem value="number">Number</SelectItem>
                                        <SelectItem value="date">Date</SelectItem>
                                        <SelectItem value="currency">Currency</SelectItem>
                                        <SelectItem value="email">Email</SelectItem>
                                        <SelectItem value="phone">Phone</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div className="flex items-end gap-2">
                                    <div className="flex items-center gap-2">
                                      <Switch
                                        checked={field.default_visible}
                                        onCheckedChange={(checked) => updateField(index, { default_visible: checked })}
                                      />
                                      <Label className="text-xs">Visible</Label>
                                    </div>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      className="h-8 w-8"
                                      onClick={() => removeField(index)}
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          <p>No fields added yet. Click "Add Field" to start.</p>
                        </div>
                      )}
                    </div>

                    <Button onClick={handleCreateSection} className="w-full">
                      <Save className="h-4 w-4 mr-2" />
                      Create Section
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Modules Section */}
            <div>
              <h2 className="text-xl font-bold mb-4">Modules ({modules.length})</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {modules.map(module => (
                  <Card key={module.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-3xl mb-2">{module.icon}</div>
                          <CardTitle className="text-lg">{module.name}</CardTitle>
                          <CardDescription>{module.description || module.code}</CardDescription>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDeleteModule(module.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sections Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Sections ({filteredSections.length})</h2>
                <Select value={selectedModule} onValueChange={setSelectedModule}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Modules</SelectItem>
                    {modules.map(m => (
                      <SelectItem key={m.id} value={m.code}>
                        {m.icon} {m.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSections.map(section => (
                  <Card key={section.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-md bg-primary/10 text-primary">
                            {section.layout_type === 'block' ? (
                              <LayoutGrid className="h-4 w-4" />
                            ) : (
                              <TableIcon className="h-4 w-4" />
                            )}
                          </div>
                          <div>
                            <CardTitle className="text-base">{section.name}</CardTitle>
                            <CardDescription className="mt-1">
                              {section.description || section.code}
                            </CardDescription>
                            <div className="flex gap-1 mt-2">
                              <Badge variant="outline" className="text-xs">
                                {section.layout_type}
                              </Badge>
                              {section.is_global && (
                                <Badge variant="secondary" className="text-xs">Global</Badge>
                              )}
                              {section.module_code && (
                                <Badge className="text-xs">
                                  {modules.find(m => m.code === section.module_code)?.icon}
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">
                              {section.fields?.length || 0} fields • {section.default_width}×{section.default_height}px
                            </p>
                          </div>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => section.id && handleDeleteSection(section.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>

              {filteredSections.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                  <LayoutGrid className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">No sections found</p>
                  <p className="text-sm mt-2">Create your first section to get started</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

