'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  FileText, 
  Layout, 
  Layers, 
  Zap, 
  Database, 
  Eye,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Package,
  FileCheck,
  Truck,
  LayoutGrid
} from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">PDF Template Builder</h1>
                <p className="text-xs text-muted-foreground">Modular Document Design</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/admin/section-library">
                <Button variant="outline">
                  <LayoutGrid className="h-4 w-4 mr-2" />
                  Section Library
                </Button>
              </Link>
              <Link href="/templates">
                <Button variant="outline">
                  <Layers className="h-4 w-4 mr-2" />
                  My Templates
                </Button>
              </Link>
              <Link href="/editor">
                <Button>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Create Template
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
            ✨ Version 1.0 - Now Available
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Build PDF Templates Visually
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Create dynamic, module-aware PDF templates with our intuitive drag-and-drop editor. 
            Perfect for <strong>invoices, indents, ePODs, and eLRs</strong>.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/editor">
              <Button size="lg" className="text-lg px-8">
                <Sparkles className="h-5 w-5 mr-2" />
                Start Building
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Link href="/editor?demo=true">
              <Button size="lg" variant="outline" className="text-lg px-8">
                <Eye className="h-5 w-5 mr-2" />
                Try Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Powerful Features</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Everything you need to create professional PDF templates with complete control
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="border-2 hover:border-blue-500 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Layout className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle>Drag & Drop Editor</CardTitle>
              <CardDescription>
                Visually design templates with intuitive drag-and-drop interface. Position sections exactly where you want them.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-purple-500 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Layers className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle>Modular Sections</CardTitle>
              <CardDescription>
                Pre-built section library for each module. Headers, tables, totals, and more - ready to use.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-green-500 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Real-time Preview</CardTitle>
              <CardDescription>
                See your changes instantly. Toggle preview mode to view templates with sample data.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-orange-500 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Database className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle>Database Integration</CardTitle>
              <CardDescription>
                Optional Supabase integration for template storage, versioning, and audit logging.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-pink-500 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Eye className="h-6 w-6 text-pink-600" />
              </div>
              <CardTitle>Field Customization</CardTitle>
              <CardDescription>
                Rename labels, show/hide fields, adjust fonts. Complete control over every element.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-indigo-500 transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-indigo-600" />
              </div>
              <CardTitle>Production Ready</CardTitle>
              <CardDescription>
                TypeScript, modern React patterns, responsive design. Built for scale and reliability.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Supported Modules */}
      <section className="container mx-auto px-6 py-16 bg-white/50">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Supported Document Types</h3>
          <p className="text-slate-600">
            Pre-configured modules with industry-standard sections and fields
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mx-auto h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle>Invoice</CardTitle>
              <CardDescription className="text-left mt-4">
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Invoice headers
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Customer details
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Line items table
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    GST summary
                  </div>
                </div>
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mx-auto h-16 w-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Package className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle>Indent</CardTitle>
              <CardDescription className="text-left mt-4">
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Indent details
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Route information
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Vehicle requirements
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Priority flags
                  </div>
                </div>
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <FileCheck className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle>ePOD</CardTitle>
              <CardDescription className="text-left mt-4">
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    POD information
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Delivery details
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Signature capture
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Timestamp tracking
                  </div>
                </div>
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mx-auto h-16 w-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <Truck className="h-8 w-8 text-orange-600" />
              </div>
              <CardTitle>eLR</CardTitle>
              <CardDescription className="text-left mt-4">
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    LR details
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Consignment info
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Transport details
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Charges breakdown
                  </div>
                </div>
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-blue-600 to-purple-600 border-none text-white">
          <CardContent className="p-12 text-center">
            <h3 className="text-4xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-xl mb-8 text-blue-100">
              Create your first template in minutes. No database setup required for demo.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/editor">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Launch Editor
                </Button>
              </Link>
              <Link href="/templates">
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-blue-600">
                  <Layers className="h-5 w-5 mr-2" />
                  Browse Templates
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-1.5 rounded-lg">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold">PDF Template Builder</span>
            </div>
            <div className="flex gap-6 text-sm text-slate-600">
              <Link href="/docs" className="hover:text-blue-600 transition-colors">Documentation</Link>
              <Link href="/api" className="hover:text-blue-600 transition-colors">API</Link>
              <Link href="/support" className="hover:text-blue-600 transition-colors">Support</Link>
            </div>
            <p className="text-sm text-slate-600">
              Built with ❤️ for document automation
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

