/**
 * Local Storage Template Management
 * Saves templates to browser's localStorage
 */

export interface SavedTemplate {
  id: string
  name: string
  module: string
  sections: any[]
  config: {
    pageWidth: number
    pageHeight: number
  }
  createdAt: string
  updatedAt: string
}

const STORAGE_KEY = 'pdf-templates'

/**
 * Get all saved templates
 */
export function getTemplates(): SavedTemplate[] {
  if (typeof window === 'undefined') return []
  
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Error loading templates:', error)
    return []
  }
}

/**
 * Save a template
 */
export function saveTemplate(template: Omit<SavedTemplate, 'id' | 'createdAt' | 'updatedAt'>): SavedTemplate {
  const templates = getTemplates()
  
  // Check if updating existing template
  const existingIndex = templates.findIndex(t => t.name === template.name && t.module === template.module)
  
  const savedTemplate: SavedTemplate = {
    ...template,
    id: existingIndex >= 0 ? templates[existingIndex].id : `template-${Date.now()}`,
    createdAt: existingIndex >= 0 ? templates[existingIndex].createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  
  if (existingIndex >= 0) {
    templates[existingIndex] = savedTemplate
  } else {
    templates.push(savedTemplate)
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(templates))
  return savedTemplate
}

/**
 * Get a template by ID
 */
export function getTemplate(id: string): SavedTemplate | null {
  const templates = getTemplates()
  return templates.find(t => t.id === id) || null
}

/**
 * Delete a template
 */
export function deleteTemplate(id: string): boolean {
  const templates = getTemplates()
  const filtered = templates.filter(t => t.id !== id)
  
  if (filtered.length < templates.length) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return true
  }
  
  return false
}

/**
 * Duplicate a template
 */
export function duplicateTemplate(id: string): SavedTemplate | null {
  const original = getTemplate(id)
  if (!original) return null
  
  const duplicate: Omit<SavedTemplate, 'id' | 'createdAt' | 'updatedAt'> = {
    name: `${original.name} (Copy)`,
    module: original.module,
    sections: JSON.parse(JSON.stringify(original.sections)), // Deep clone
    config: { ...original.config }
  }
  
  return saveTemplate(duplicate)
}

/**
 * Export template as JSON file
 */
export function exportTemplate(template: SavedTemplate): void {
  const dataStr = JSON.stringify(template, null, 2)
  const dataBlob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(dataBlob)
  
  const link = document.createElement('a')
  link.href = url
  link.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Import template from JSON file
 */
export function importTemplate(jsonString: string): SavedTemplate {
  const template = JSON.parse(jsonString)
  return saveTemplate({
    name: template.name || 'Imported Template',
    module: template.module || 'Invoice',
    sections: template.sections || [],
    config: template.config || { pageWidth: 794, pageHeight: 1123 }
  })
}

