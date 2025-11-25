'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  FileText, 
  Plus, 
  Search, 
  Edit, 
  Copy, 
  Trash2,
  ArrowLeft,
  LayoutGrid,
  Table as TableIcon,
  Eye
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { toast } from 'sonner'

// Mock templates data
const MOCK_TEMPLATES = [
  {
    id: '1',
    name: 'Standard Invoice',
    module: 'Invoice',
    sectionCount: 6,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-20',
  },
  {
    id: '2',
    name: 'GST Invoice',
    module: 'Invoice',
    sectionCount: 7,
    createdAt: '2025-01-10',
    updatedAt: '2025-01-18',
  },
  {
    id: '3',
    name: 'Freight Indent',
    module: 'Indent',
    sectionCount: 4,
    createdAt: '2025-01-12',
    updatedAt: '2025-01-16',
  },
  {
    id: '4',
    name: 'Delivery POD',
    module: 'ePOD',
    sectionCount: 5,
    createdAt: '2025-01-08',
    updatedAt: '2025-01-15',
  },
  {
    id: '5',
    name: 'Transport LR',
    module: 'eLR',
    sectionCount: 6,
    createdAt: '2025-01-05',
    updatedAt: '2025-01-14',
  },
]

const MODULE_ICONS: Record<string, string> = {
  Invoice: '📄',
  Indent: '📋',
  ePOD: '✅',
  eLR: '🚚',
}

export default function TemplatesPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [moduleFilter, setModuleFilter] = useState<string>('all')
  const [templates, setTemplates] = useState(MOCK_TEMPLATES)
  const [loading, setLoading] = useState(true)
  const [isSupabaseReady, setIsSupabaseReady] = useState(false)

  // Load templates from Supabase or localStorage
  useEffect(() => {
    loadTemplates()
  }, [])

  async function loadTemplates() {
    setLoading(true)
    
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      // Load from localStorage
      try {
        const saved = localStorage.getItem('pdf-templates')
        if (saved) {
          const localTemplates = JSON.parse(saved)
          setTemplates(localTemplates.map((t: any) => ({
            id: t.id,
            name: t.name,
            module: t.module,
            sectionCount: t.sections?.length || 0,
            createdAt: t.createdAt,
            updatedAt: t.updatedAt
          })))
        } else {
          setTemplates(MOCK_TEMPLATES)
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error)
        setTemplates(MOCK_TEMPLATES)
      }
      setIsSupabaseReady(false)
      setLoading(false)
      return
    }

    // Load from Supabase
    try {
      const { data, error } = await supabase
        .from('pdf_templates')
        .select('*')
        .is('deleted_at', null)
        .order('updated_at', { ascending: false })

      if (error) throw error

      if (data && data.length > 0) {
        setTemplates(data.map((t: any) => ({
          id: t.id,
          name: t.name,
          module: t.module,
          sectionCount: Array.isArray(t.sections) ? t.sections.length : 0,
          createdAt: t.created_at,
          updatedAt: t.updated_at
        })))
        setIsSupabaseReady(true)
      } else {
        setTemplates(MOCK_TEMPLATES)
      }
    } catch (error: any) {
      console.error('Error loading templates:', error)
      toast.error('Failed to load templates', {
        description: 'Using demo data instead.'
      })
      setTemplates(MOCK_TEMPLATES)
      setIsSupabaseReady(false)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(templateId: string) {
    if (!confirm('Are you sure you want to delete this template?')) return

    if (!isSupabaseReady) {
      // Delete from localStorage
      const saved = localStorage.getItem('pdf-templates') || '[]'
      const templates = JSON.parse(saved)
      const filtered = templates.filter((t: any) => t.id !== templateId)
      localStorage.setItem('pdf-templates', JSON.stringify(filtered))
      loadTemplates()
      toast.success('Template deleted')
      return
    }

    // Delete from Supabase (soft delete)
    try {
      const { error } = await supabase
        .from('pdf_templates')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', templateId)

      if (error) throw error

      toast.success('Template deleted')
      loadTemplates()
    } catch (error: any) {
      console.error('Error deleting template:', error)
      toast.error('Failed to delete template')
    }
  }

  async function handleDuplicate(templateId: string) {
    if (!isSupabaseReady) {
      // Duplicate in localStorage
      const saved = localStorage.getItem('pdf-templates') || '[]'
      const templates = JSON.parse(saved)
      const original = templates.find((t: any) => t.id === templateId)
      if (!original) return

      const duplicate = {
        ...original,
        id: `template-${Date.now()}`,
        name: `${original.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      templates.push(duplicate)
      localStorage.setItem('pdf-templates', JSON.stringify(templates))
      loadTemplates()
      toast.success('Template duplicated')
      return
    }

    // Duplicate in Supabase
    try {
      const { data: original, error: fetchError } = await supabase
        .from('pdf_templates')
        .select('*')
        .eq('id', templateId)
        .single()

      if (fetchError) throw fetchError

      const { error: insertError } = await supabase
        .from('pdf_templates')
        .insert([{
          name: `${original.name} (Copy)`,
          module: original.module,
          description: original.description,
          sections: original.sections,
          page_config: original.page_config
        }])

      if (insertError) throw insertError

      toast.success('Template duplicated')
      loadTemplates()
    } catch (error: any) {
      console.error('Error duplicating template:', error)
      toast.error('Failed to duplicate template')
    }
  }

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesModule = moduleFilter === 'all' || template.module === moduleFilter
    return matchesSearch && matchesModule
  })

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
                <h1 className="text-2xl font-bold">My Templates</h1>
                <p className="text-sm text-muted-foreground">
                  {filteredTemplates.length} template{filteredTemplates.length !== 1 && 's'}
                  {!isSupabaseReady && ' • Using local storage'}
                  {isSupabaseReady && ' • Connected to database'}
                </p>
              </div>
            </div>

            <Link href="/editor">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Template
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={moduleFilter} onValueChange={setModuleFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Modules" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Modules</SelectItem>
              <SelectItem value="Invoice">📄 Invoice</SelectItem>
              <SelectItem value="Indent">📋 Indent</SelectItem>
              <SelectItem value="ePOD">✅ ePOD</SelectItem>
              <SelectItem value="eLR">🚚 eLR</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading templates...</p>
          </div>
        ) : filteredTemplates.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <Card key={template.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">
                        {MODULE_ICONS[template.module]}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <Badge variant="outline" className="mt-1">
                          {template.module}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs">
                      <LayoutGrid className="h-3 w-3" />
                      {template.sectionCount} sections
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <FileText className="h-3 w-3" />
                      Updated {new Date(template.updatedAt).toLocaleDateString()}
                    </div>
                  </CardDescription>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="flex-1"
                      onClick={() => router.push('/editor?template=' + template.id + '&preview=true')}
                    >
                      <Eye className="h-3 w-3 mr-2" />
                      View
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => router.push('/editor?template=' + template.id)}
                    >
                      <Edit className="h-3 w-3 mr-2" />
                      Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDuplicate(template.id)}
                      title="Duplicate template"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDelete(template.id)}
                      title="Delete template"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FileText className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No templates found</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery || moduleFilter !== 'all' 
                ? 'Try adjusting your filters'
                : 'Get started by creating your first template'}
            </p>
            {!searchQuery && moduleFilter === 'all' && (
              <Link href="/editor">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Template
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

