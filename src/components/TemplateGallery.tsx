import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Copy, 
  Search, 
  Layout,
  FileText,
  Star,
  Eye
} from 'lucide-react';
import { getTemplates, deleteTemplate, createTemplate, updateTemplate } from '../utils/api';
import type { Template } from '../types';
import { toast } from 'sonner@2.0.3';
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from './ui/alert-dialog';
import { DocumentRenderer } from './DocumentRenderer';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

interface TemplateGalleryProps {
  onEditTemplate: (templateId: string) => void;
  onCreateTemplate: () => void;
}

export function TemplateGallery({ onEditTemplate, onCreateTemplate }: TemplateGalleryProps) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [templateToDelete, setTemplateToDelete] = useState<Template | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      const { templates: data } = await getTemplates();
      setTemplates(data);
    } catch (error: any) {
      toast.error('Failed to load templates');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTemplate = async () => {
    if (!templateToDelete) return;

    try {
      await deleteTemplate(templateToDelete.id);
      toast.success('Template deleted successfully');
      setTemplates(templates.filter(t => t.id !== templateToDelete.id));
      setDeleteDialogOpen(false);
      setTemplateToDelete(null);
    } catch (error: any) {
      toast.error('Failed to delete template');
      console.error(error);
    }
  };

  const handleDuplicateTemplate = async (template: Template) => {
    try {
      const duplicatedTemplate = {
        name: `${template.name} (Copy)`,
        sections: template.sections,
        globalStyles: template.globalStyles,
        documentType: template.documentType,
        isDefault: false,
      };

      const { template: newTemplate } = await createTemplate(duplicatedTemplate);
      toast.success('Template duplicated successfully');
      setTemplates([...templates, newTemplate]);
    } catch (error: any) {
      toast.error('Failed to duplicate template');
      console.error(error);
    }
  };

  const handleSetDefault = async (template: Template) => {
    try {
      // Unset all other defaults
      const updates = templates.map(t => {
        if (t.isDefault && t.id !== template.id) {
          return updateTemplate(t.id, { isDefault: false });
        }
        return Promise.resolve(null);
      });

      await Promise.all(updates);

      // Set this template as default
      await updateTemplate(template.id, { isDefault: true });

      toast.success('Default template updated');
      await loadTemplates();
    } catch (error: any) {
      toast.error('Failed to update default template');
      console.error(error);
    }
  };

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePreview = (template: Template) => {
    setPreviewTemplate(template);
    setPreviewOpen(true);
  };

  // Mock document data for preview
  const getMockDocument = () => ({
    type: 'invoice' as const,
    documentNumber: 'INV-00001',
    documentDate: new Date().toISOString(),
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    paymentTerms: 'Net 30',
    notes: 'Thank you for your business!',
    terms: 'All sales are final.',
    lineItems: [
      {
        id: '1',
        description: 'Web Design Services',
        quantity: 10,
        unitPrice: 100,
        taxRate: 20,
        total: 1200,
      },
      {
        id: '2',
        description: 'Development Hours',
        quantity: 20,
        unitPrice: 150,
        taxRate: 20,
        total: 3600,
      },
    ],
    subtotal: 4000,
    taxAmount: 800,
    total: 4800,
    client: {
      id: '1',
      companyName: 'Sample Client Co.',
      contactPerson: 'John Doe',
      email: 'john@example.com',
      phone: '+1 234 567 8900',
      billingAddress: {
        line1: '123 Main St',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'USA',
      },
    },
  });

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="mt-2 text-gray-600">Loading templates...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl">Template Gallery</h1>
          <p className="text-gray-600 mt-1">Manage and organize your invoice templates</p>
        </div>
        <Button onClick={onCreateTemplate} size="lg">
          <Plus className="w-5 h-5 mr-2" />
          Create New Template
        </Button>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="text-sm text-gray-600">
          {filteredTemplates.length} {filteredTemplates.length === 1 ? 'template' : 'templates'}
        </div>
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <Card className="border-dashed border-2">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="bg-indigo-100 p-4 rounded-full mb-4">
              <Layout className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-lg font-medium mb-1">
              {searchQuery ? 'No templates found' : 'No templates yet'}
            </h3>
            <p className="text-gray-600 text-center mb-4">
              {searchQuery
                ? 'Try adjusting your search query'
                : 'Create your first template to get started'}
            </p>
            {!searchQuery && (
              <Button onClick={onCreateTemplate}>
                <Plus className="w-4 h-4 mr-2" />
                Create Template
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Template Grid - Kanban Style */}
      {filteredTemplates.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map((template) => (
            <Card 
              key={template.id} 
              className="group hover:shadow-lg transition-all duration-200 border-2 hover:border-indigo-300 flex flex-col"
            >
              {/* Template Preview Thumbnail */}
              <div className="relative bg-gray-100 aspect-[210/297] overflow-hidden rounded-t-lg">
                <div 
                  className="absolute inset-0 cursor-pointer"
                  onClick={() => handlePreview(template)}
                >
                  {/* Miniature preview using DocumentRenderer */}
                  <div className="transform scale-[0.25] origin-top-left pointer-events-none" style={{ width: '400%', height: '400%' }}>
                    <div className="bg-white shadow-sm" style={{ width: '210mm', minHeight: '297mm' }}>
                      <DocumentRenderer
                        template={template}
                        document={getMockDocument()}
                      />
                    </div>
                  </div>
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handlePreview(template)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                </div>

                {/* Default Badge */}
                {template.isDefault && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-yellow-500 text-white">
                      <Star className="w-3 h-3 mr-1" />
                      Default
                    </Badge>
                  </div>
                )}

                {/* Document Type Badge */}
                {template.documentType && (
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary">
                      {template.documentType}
                    </Badge>
                  </div>
                )}
              </div>

              {/* Template Info */}
              <CardContent className="flex-1 flex flex-col p-4">
                <div className="flex-1">
                  <h3 className="font-medium text-lg mb-1 line-clamp-1" title={template.name}>
                    {template.name}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 space-x-2">
                    <FileText className="w-3 h-3" />
                    <span>
                      {Object.values(template.sections).reduce(
                        (acc, section) => acc + section.length,
                        0
                      )} rows
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Updated {new Date(template.updatedAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => onEditTemplate(template.id)}
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDuplicateTemplate(template)}
                    title="Duplicate"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>

                  {!template.isDefault && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSetDefault(template)}
                      title="Set as default"
                    >
                      <Star className="w-4 h-4" />
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setTemplateToDelete(template);
                      setDeleteDialogOpen(true);
                    }}
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Template</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{templateToDelete?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setTemplateToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteTemplate}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="!max-w-none w-[min(95vw,calc(210mm+8rem))] h-[95vh] max-h-[95vh] p-0 gap-0 flex flex-col">
          <DialogHeader className="px-6 py-4 border-b shrink-0">
            <DialogTitle className="flex items-center space-x-2">
              <Eye className="w-5 h-5" />
              <span>Template Preview - {previewTemplate?.name}</span>
            </DialogTitle>
            <DialogDescription>
              Full-size preview of the template with sample data
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto px-6 py-6 bg-gray-200 min-h-0">
            <div className="mx-auto" style={{ width: '210mm' }}>
              <div className="bg-white shadow-2xl" style={{ minHeight: '297mm' }}>
                {previewTemplate && (
                  <DocumentRenderer
                    template={previewTemplate}
                    document={getMockDocument()}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="px-6 py-4 border-t bg-gray-50 flex justify-between items-center shrink-0">
            <div className="text-sm text-gray-600">
              A4 Size: 210mm × 297mm
            </div>
            <div className="flex gap-2">
              {previewTemplate && (
                <Button 
                  variant="outline"
                  onClick={() => {
                    setPreviewOpen(false);
                    onEditTemplate(previewTemplate.id);
                  }}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Template
                </Button>
              )}
              <Button onClick={() => setPreviewOpen(false)}>
                Close Preview
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
