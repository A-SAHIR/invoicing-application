import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { getClients, getArticles, createDocument, updateDocument, getDocument, getTemplates, getSettings } from '../utils/api';
import type { Client, Article, LineItem, DocumentType, Template, UserSettings } from '../types';
import { Plus, Trash2, Save, Send, ArrowLeft, Eye, FileText } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { DocumentRenderer } from './DocumentRenderer';

interface InvoiceCreatorProps {
  onNavigate: (page: string) => void;
  documentId?: string;
  viewMode?: boolean;
}

export function InvoiceCreator({ onNavigate, documentId, viewMode }: InvoiceCreatorProps) {
  const [clients, setClients] = useState<Client[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  const [formData, setFormData] = useState({
    type: 'invoice' as DocumentType,
    clientId: '',
    templateId: '',
    documentDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    paymentTerms: 'Net 30',
    notes: '',
    terms: '',
  });

  const [lineItems, setLineItems] = useState<LineItem[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (documentId) {
      loadDocument();
    }
  }, [documentId]);

  const loadData = async () => {
    try {
      const [clientsData, articlesData, templatesData, settingsData] = await Promise.all([
        getClients(),
        getArticles(),
        getTemplates(),
        getSettings().catch(() => ({ settings: null })),
      ]);
      setClients(clientsData.clients);
      setArticles(articlesData.articles);
      setTemplates(templatesData.templates);
      setSettings(settingsData?.settings || null);
      
      // Set default template if available
      if (templatesData.templates.length > 0 && !formData.templateId) {
        const defaultTemplate = templatesData.templates.find(t => t.isDefault) || templatesData.templates[0];
        setFormData(prev => ({ ...prev, templateId: defaultTemplate.id }));
      }
    } catch (error: any) {
      toast.error('Failed to load data');
      console.error(error);
    }
  };

  const loadDocument = async () => {
    if (!documentId) return;
    
    try {
      const { document } = await getDocument(documentId);
      setFormData({
        type: document.type,
        clientId: document.clientId,
        templateId: document.templateId || '',
        documentDate: document.documentDate.split('T')[0],
        dueDate: document.dueDate ? document.dueDate.split('T')[0] : '',
        paymentTerms: document.paymentTerms || 'Net 30',
        notes: document.notes || '',
        terms: document.terms || '',
      });
      setLineItems(document.lineItems);
    } catch (error: any) {
      toast.error('Failed to load document');
    }
  };

  const addLineItem = (articleId?: string) => {
    if (articleId) {
      const article = articles.find(a => a.id === articleId);
      if (article) {
        const newItem: LineItem = {
          id: crypto.randomUUID(),
          articleId: article.id,
          description: article.name,
          quantity: 1,
          unitPrice: article.unitPrice,
          taxRate: article.taxRate,
          total: article.unitPrice,
        };
        setLineItems([...lineItems, newItem]);
        return;
      }
    }
    
    // Add empty line item
    const newItem: LineItem = {
      id: crypto.randomUUID(),
      description: '',
      quantity: 1,
      unitPrice: 0,
      taxRate: 0,
      total: 0,
    };
    setLineItems([...lineItems, newItem]);
  };

  const updateLineItem = (id: string, updates: Partial<LineItem>) => {
    setLineItems(lineItems.map(item => {
      if (item.id === id) {
        const updated = { ...item, ...updates };
        updated.total = updated.quantity * updated.unitPrice;
        return updated;
      }
      return item;
    }));
  };

  const removeLineItem = (id: string) => {
    setLineItems(lineItems.filter(item => item.id !== id));
  };

  const calculateTotals = () => {
    const subtotal = lineItems.reduce((sum, item) => sum + item.total, 0);
    const taxAmount = lineItems.reduce((sum, item) => sum + (item.total * item.taxRate / 100), 0);
    const total = subtotal + taxAmount;
    
    return { subtotal, taxAmount, total };
  };

  const handleSave = async (status: 'draft' | 'sent') => {
    if (!formData.clientId) {
      toast.error('Please select a client');
      return;
    }
    
    if (lineItems.length === 0) {
      toast.error('Please add at least one line item');
      return;
    }
    
    setLoading(true);
    
    try {
      const { subtotal, taxAmount, total } = calculateTotals();
      
      const documentData = {
        ...formData,
        lineItems,
        status,
        subtotal,
        taxAmount,
        total,
        balanceDue: total,
      };
      
      if (documentId) {
        await updateDocument(documentId, documentData);
        toast.success('Document updated successfully');
      } else {
        await createDocument(documentData);
        toast.success('Document created successfully');
      }
      
      onNavigate('documents');
    } catch (error: any) {
      toast.error(error.message || 'Failed to save document');
    } finally {
      setLoading(false);
    }
  };

  const { subtotal, taxAmount, total } = calculateTotals();

  const selectedClient = clients.find(c => c.id === formData.clientId) || null;
  const selectedTemplate = templates.find(t => t.id === formData.templateId) || null;

  const currentDocument = {
    ...formData,
    lineItems,
    subtotal,
    taxAmount,
    total,
    balanceDue: total,
    documentNumber: documentId ? 'INV-00001' : 'DRAFT',
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => onNavigate('documents')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl">
              {viewMode ? 'View' : documentId ? 'Edit' : 'Create'} {formData.type.charAt(0).toUpperCase() + formData.type.slice(1)}
            </h1>
          </div>
        </div>
        {!viewMode && (
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => handleSave('draft')} disabled={loading}>
              <Save className="w-4 h-4 mr-2" />
              Save as Draft
            </Button>
            <Button onClick={() => handleSave('sent')} disabled={loading}>
              <Send className="w-4 h-4 mr-2" />
              Save & Send
            </Button>
          </div>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'edit' | 'preview')} className="space-y-4">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="edit" className="flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span>Edit</span>
          </TabsTrigger>
          <TabsTrigger value="preview" className="flex items-center space-x-2">
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="edit" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
          {/* Document Details */}
          <Card>
            <CardHeader>
              <CardTitle>Document Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Document Type</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: DocumentType) => setFormData({ ...formData, type: value })}
                    disabled={viewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="invoice">Invoice</SelectItem>
                      <SelectItem value="quote">Quote</SelectItem>
                      <SelectItem value="purchase_order">Purchase Order</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Client</Label>
                  <Select
                    value={formData.clientId}
                    onValueChange={(value) => setFormData({ ...formData, clientId: value })}
                    disabled={viewMode}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select client" />
                    </SelectTrigger>
                    <SelectContent>
                      {clients.map(client => (
                        <SelectItem key={client.id} value={client.id}>
                          {client.companyName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Template</Label>
                  <Select
                    value={formData.templateId}
                    onValueChange={(value) => setFormData({ ...formData, templateId: value })}
                    disabled={viewMode}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select template" />
                    </SelectTrigger>
                    <SelectContent>
                      {templates.map(template => (
                        <SelectItem key={template.id} value={template.id}>
                          {template.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Document Date</Label>
                  <Input
                    type="date"
                    value={formData.documentDate}
                    onChange={(e) => setFormData({ ...formData, documentDate: e.target.value })}
                    disabled={viewMode}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    disabled={viewMode}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Payment Terms</Label>
                <Input
                  value={formData.paymentTerms}
                  onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                  disabled={viewMode}
                />
              </div>
            </CardContent>
          </Card>

          {/* Line Items */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Line Items</CardTitle>
                {!viewMode && (
                  <div className="flex space-x-2">
                    <Select onValueChange={addLineItem}>
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Add from catalog" />
                      </SelectTrigger>
                      <SelectContent>
                        {articles.map(article => (
                          <SelectItem key={article.id} value={article.id}>
                            {article.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button onClick={() => addLineItem()}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Item
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-24">Qty</TableHead>
                    <TableHead className="w-32">Unit Price</TableHead>
                    <TableHead className="w-24">Tax %</TableHead>
                    <TableHead className="w-32">Total</TableHead>
                    {!viewMode && <TableHead className="w-16"></TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lineItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Input
                          value={item.description}
                          onChange={(e) => updateLineItem(item.id, { description: e.target.value })}
                          disabled={viewMode}
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.quantity}
                          onChange={(e) => updateLineItem(item.id, { quantity: parseFloat(e.target.value) || 0 })}
                          disabled={viewMode}
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.unitPrice}
                          onChange={(e) => updateLineItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                          disabled={viewMode}
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.01"
                          value={item.taxRate}
                          onChange={(e) => updateLineItem(item.id, { taxRate: parseFloat(e.target.value) || 0 })}
                          disabled={viewMode}
                        />
                      </TableCell>
                      <TableCell>${item.total.toFixed(2)}</TableCell>
                      {!viewMode && (
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeLineItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Notes and Terms */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  disabled={viewMode}
                />
              </div>
              <div className="space-y-2">
                <Label>Terms & Conditions</Label>
                <Textarea
                  value={formData.terms}
                  onChange={(e) => setFormData({ ...formData, terms: e.target.value })}
                  rows={3}
                  disabled={viewMode}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span>${taxAmount.toFixed(2)}</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span>Total</span>
                <span className="text-2xl">${total.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
        </TabsContent>

        <TabsContent value="preview" className="space-y-4">
          {!formData.templateId ? (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <Eye className="w-16 h-16 mx-auto text-gray-400" />
                <div>
                  <h3 className="text-xl mb-2">No Template Selected</h3>
                  <p className="text-gray-600 mb-4">
                    Please select a template from the Edit tab to see the preview
                  </p>
                  <Button onClick={() => setActiveTab('edit')}>
                    Go to Edit Tab
                  </Button>
                </div>
              </div>
            </Card>
          ) : !formData.clientId ? (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <Eye className="w-16 h-16 mx-auto text-gray-400" />
                <div>
                  <h3 className="text-xl mb-2">No Client Selected</h3>
                  <p className="text-gray-600 mb-4">
                    Please select a client from the Edit tab to see the full preview
                  </p>
                  <Button onClick={() => setActiveTab('edit')}>
                    Go to Edit Tab
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Eye className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">Document Preview</p>
                    <p className="text-sm text-blue-700">
                      This is how your document will appear when printed or exported as PDF.
                      Template: <span className="font-medium">{selectedTemplate?.name}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-200 p-8 rounded-lg overflow-x-auto">
                <div className="mx-auto shadow-2xl" style={{ width: '210mm', minHeight: '297mm' }}>
                  <DocumentRenderer
                    template={selectedTemplate}
                    document={currentDocument}
                    client={selectedClient}
                    settings={settings}
                    showShadow={false}
                  />
                </div>
              </div>

              {!viewMode && (
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setActiveTab('edit')}>
                    <FileText className="w-4 h-4 mr-2" />
                    Back to Edit
                  </Button>
                  <Button variant="outline" onClick={() => handleSave('draft')} disabled={loading}>
                    <Save className="w-4 h-4 mr-2" />
                    Save as Draft
                  </Button>
                  <Button onClick={() => handleSave('sent')} disabled={loading}>
                    <Send className="w-4 h-4 mr-2" />
                    Save & Send
                  </Button>
                </div>
              )}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
