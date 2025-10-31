import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Card } from './ui/card';
import type { ComponentConfig, ComponentType } from '../types';
import { Settings, Eye } from 'lucide-react';
import { TemplatePreview } from './TemplatePreview';

interface ComponentConfiguratorProps {
  component: ComponentConfig | null;
  open: boolean;
  onClose: () => void;
  onSave: (config: ComponentConfig) => void;
}

export function ComponentConfigurator({ component, open, onClose, onSave }: ComponentConfiguratorProps) {
  const [config, setConfig] = useState<ComponentConfig | null>(null);

  useEffect(() => {
    if (component) {
      setConfig({ ...component });
    }
  }, [component]);

  if (!config) return null;

  const handleSave = () => {
    onSave(config);
    onClose();
  };

  const updateProperty = (key: string, value: any) => {
    setConfig({
      ...config,
      properties: {
        ...config.properties,
        [key]: value,
      },
    });
  };

  const updateStyle = (key: string, value: any) => {
    setConfig({
      ...config,
      style: {
        ...config.style,
        [key]: value,
      },
    });
  };

  const toggleVisibleField = (field: string, value: boolean) => {
    setConfig({
      ...config,
      visibleFields: {
        ...config.visibleFields,
        [field]: value,
      },
    });
  };

  const renderCompanyInfoConfig = () => (
    <div className="space-y-4">
      <div>
        <h3 className="font-medium mb-3">Visible Fields</h3>
        <div className="space-y-2">
          {['logo', 'name', 'address', 'phone', 'email', 'website', 'taxId', 'registrationNumber'].map((field) => (
            <div key={field} className="flex items-center justify-between">
              <Label className="capitalize">{field.replace(/([A-Z])/g, ' $1').trim()}</Label>
              <Switch
                checked={config.visibleFields?.[field] ?? true}
                onCheckedChange={(checked) => toggleVisibleField(field, checked)}
              />
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      <div>
        <h3 className="font-medium mb-3">Labels</h3>
        <div className="space-y-3">
          <div className="space-y-2">
            <Label>Company Name Label</Label>
            <Input
              value={config.properties?.nameLabel || 'Company Name'}
              onChange={(e) => updateProperty('nameLabel', e.target.value)}
              placeholder="Company Name"
            />
          </div>
          <div className="space-y-2">
            <Label>Show Logo Border</Label>
            <Switch
              checked={config.properties?.logoBorder ?? false}
              onCheckedChange={(checked) => updateProperty('logoBorder', checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderClientInfoConfig = () => (
    <div className="space-y-4">
      <div>
        <h3 className="font-medium mb-3">Visible Fields</h3>
        <div className="space-y-2">
          {['companyName', 'contactPerson', 'address', 'phone', 'email', 'taxId'].map((field) => (
            <div key={field} className="flex items-center justify-between">
              <Label className="capitalize">{field.replace(/([A-Z])/g, ' $1').trim()}</Label>
              <Switch
                checked={config.visibleFields?.[field] ?? true}
                onCheckedChange={(checked) => toggleVisibleField(field, checked)}
              />
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      <div className="space-y-3">
        <div className="space-y-2">
          <Label>Section Title</Label>
          <Input
            value={config.properties?.title || 'Bill To'}
            onChange={(e) => updateProperty('title', e.target.value)}
            placeholder="Bill To"
          />
        </div>
        <div className="space-y-2">
          <Label>Show Title</Label>
          <Switch
            checked={config.properties?.showTitle ?? true}
            onCheckedChange={(checked) => updateProperty('showTitle', checked)}
          />
        </div>
      </div>
    </div>
  );

  const renderDocumentDetailsConfig = () => (
    <div className="space-y-4">
      <div>
        <h3 className="font-medium mb-3">Visible Fields</h3>
        <div className="space-y-2">
          {['documentNumber', 'documentDate', 'dueDate', 'paymentTerms', 'referenceNumber', 'poNumber'].map((field) => (
            <div key={field} className="flex items-center justify-between">
              <Label className="capitalize">{field.replace(/([A-Z])/g, ' $1').trim()}</Label>
              <Switch
                checked={config.visibleFields?.[field] ?? true}
                onCheckedChange={(checked) => toggleVisibleField(field, checked)}
              />
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      <div className="space-y-3">
        <div className="space-y-2">
          <Label>Document Number Label</Label>
          <Input
            value={config.properties?.numberLabel || 'Invoice #'}
            onChange={(e) => updateProperty('numberLabel', e.target.value)}
            placeholder="Invoice #"
          />
        </div>
        <div className="space-y-2">
          <Label>Date Label</Label>
          <Input
            value={config.properties?.dateLabel || 'Date'}
            onChange={(e) => updateProperty('dateLabel', e.target.value)}
            placeholder="Date"
          />
        </div>
        <div className="space-y-2">
          <Label>Due Date Label</Label>
          <Input
            value={config.properties?.dueDateLabel || 'Due Date'}
            onChange={(e) => updateProperty('dueDateLabel', e.target.value)}
            placeholder="Due Date"
          />
        </div>
        <div className="space-y-2">
          <Label>Date Format</Label>
          <Select
            value={config.properties?.dateFormat || 'MM/DD/YYYY'}
            onValueChange={(value) => updateProperty('dateFormat', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
              <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
              <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
              <SelectItem value="MMM DD, YYYY">MMM DD, YYYY</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderLineItemsConfig = () => (
    <div className="space-y-4">
      <div>
        <h3 className="font-medium mb-3">Visible Columns</h3>
        <div className="space-y-2">
          {['description', 'quantity', 'unitPrice', 'taxRate', 'discount', 'total'].map((field) => (
            <div key={field} className="flex items-center justify-between">
              <Label className="capitalize">{field.replace(/([A-Z])/g, ' $1').trim()}</Label>
              <Switch
                checked={config.visibleFields?.[field] ?? true}
                onCheckedChange={(checked) => toggleVisibleField(field, checked)}
              />
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      <div className="space-y-3">
        <div className="space-y-2">
          <Label>Column Headers</Label>
          <div className="space-y-2">
            <Input
              value={config.properties?.descriptionHeader || 'Description'}
              onChange={(e) => updateProperty('descriptionHeader', e.target.value)}
              placeholder="Description"
            />
            <Input
              value={config.properties?.quantityHeader || 'Qty'}
              onChange={(e) => updateProperty('quantityHeader', e.target.value)}
              placeholder="Qty"
            />
            <Input
              value={config.properties?.priceHeader || 'Price'}
              onChange={(e) => updateProperty('priceHeader', e.target.value)}
              placeholder="Price"
            />
            <Input
              value={config.properties?.totalHeader || 'Total'}
              onChange={(e) => updateProperty('totalHeader', e.target.value)}
              placeholder="Total"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Alternating Row Colors</Label>
          <Switch
            checked={config.properties?.alternatingRows ?? true}
            onCheckedChange={(checked) => updateProperty('alternatingRows', checked)}
          />
        </div>
        <div className="space-y-2">
          <Label>Show Borders</Label>
          <Switch
            checked={config.properties?.showBorders ?? true}
            onCheckedChange={(checked) => updateProperty('showBorders', checked)}
          />
        </div>
      </div>
    </div>
  );

  const renderTotalsConfig = () => (
    <div className="space-y-4">
      <div>
        <h3 className="font-medium mb-3">Visible Lines</h3>
        <div className="space-y-2">
          {['subtotal', 'discount', 'tax', 'shipping', 'total', 'amountPaid', 'balanceDue'].map((field) => (
            <div key={field} className="flex items-center justify-between">
              <Label className="capitalize">{field.replace(/([A-Z])/g, ' $1').trim()}</Label>
              <Switch
                checked={config.visibleFields?.[field] ?? true}
                onCheckedChange={(checked) => toggleVisibleField(field, checked)}
              />
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      <div className="space-y-3">
        <div className="space-y-2">
          <Label>Labels</Label>
          <Input
            value={config.properties?.subtotalLabel || 'Subtotal'}
            onChange={(e) => updateProperty('subtotalLabel', e.target.value)}
            placeholder="Subtotal"
          />
          <Input
            value={config.properties?.taxLabel || 'Tax'}
            onChange={(e) => updateProperty('taxLabel', e.target.value)}
            placeholder="Tax"
          />
          <Input
            value={config.properties?.totalLabel || 'Total'}
            onChange={(e) => updateProperty('totalLabel', e.target.value)}
            placeholder="Total"
          />
        </div>
        <div className="space-y-2">
          <Label>Currency Symbol</Label>
          <Input
            value={config.properties?.currencySymbol || '$'}
            onChange={(e) => updateProperty('currencySymbol', e.target.value)}
            placeholder="$"
          />
        </div>
        <div className="space-y-2">
          <Label>Number of Decimals</Label>
          <Select
            value={String(config.properties?.decimals || 2)}
            onValueChange={(value) => updateProperty('decimals', parseInt(value))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">0</SelectItem>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="3">3</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderNotesConfig = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Section Title</Label>
        <Input
          value={config.properties?.title || 'Notes'}
          onChange={(e) => updateProperty('title', e.target.value)}
          placeholder="Notes"
        />
      </div>
      <div className="space-y-2">
        <Label>Show Title</Label>
        <Switch
          checked={config.properties?.showTitle ?? true}
          onCheckedChange={(checked) => updateProperty('showTitle', checked)}
        />
      </div>
      <div className="space-y-2">
        <Label>Default Content</Label>
        <Textarea
          value={config.properties?.defaultContent || ''}
          onChange={(e) => updateProperty('defaultContent', e.target.value)}
          placeholder="Thank you for your business!"
          rows={4}
        />
      </div>
    </div>
  );

  const renderTextConfig = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Text Content</Label>
        <Textarea
          value={config.properties?.content || ''}
          onChange={(e) => updateProperty('content', e.target.value)}
          placeholder="Enter your text here..."
          rows={4}
        />
      </div>
      <div className="space-y-2">
        <Label>Text Size</Label>
        <Select
          value={config.properties?.textSize || 'base'}
          onValueChange={(value) => updateProperty('textSize', value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="xs">Extra Small</SelectItem>
            <SelectItem value="sm">Small</SelectItem>
            <SelectItem value="base">Normal</SelectItem>
            <SelectItem value="lg">Large</SelectItem>
            <SelectItem value="xl">Extra Large</SelectItem>
            <SelectItem value="2xl">2X Large</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const renderDividerConfig = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Line Style</Label>
        <Select
          value={config.properties?.lineStyle || 'solid'}
          onValueChange={(value) => updateProperty('lineStyle', value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="solid">Solid</SelectItem>
            <SelectItem value="dashed">Dashed</SelectItem>
            <SelectItem value="dotted">Dotted</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Line Thickness</Label>
        <Select
          value={String(config.properties?.thickness || 1)}
          onValueChange={(value) => updateProperty('thickness', parseInt(value))}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Thin</SelectItem>
            <SelectItem value="2">Medium</SelectItem>
            <SelectItem value="3">Thick</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Spacing (px)</Label>
        <Input
          type="number"
          value={config.properties?.spacing || 16}
          onChange={(e) => updateProperty('spacing', parseInt(e.target.value))}
          min="0"
          max="100"
        />
      </div>
    </div>
  );

  const renderComponentSpecificConfig = () => {
    switch (config.type) {
      case 'company-info':
        return renderCompanyInfoConfig();
      case 'client-info':
        return renderClientInfoConfig();
      case 'document-details':
        return renderDocumentDetailsConfig();
      case 'line-items':
        return renderLineItemsConfig();
      case 'totals':
        return renderTotalsConfig();
      case 'notes':
        return renderNotesConfig();
      case 'text':
        return renderTextConfig();
      case 'divider':
        return renderDividerConfig();
      default:
        return <p className="text-gray-500">No configuration available for this component.</p>;
    }
  };

  const getComponentLabel = (type: ComponentType) => {
    const labels: Record<ComponentType, string> = {
      'company-info': 'Company Information',
      'client-info': 'Client Information',
      'document-details': 'Document Details',
      'line-items': 'Line Items Table',
      'totals': 'Totals',
      'notes': 'Notes',
      'signature': 'Signature',
      'text': 'Text Block',
      'image': 'Image',
      'divider': 'Divider',
      'qrcode': 'QR Code',
    };
    return labels[type] || type;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Configure {getComponentLabel(config.type)}</span>
          </DialogTitle>
          <DialogDescription>
            Customize how this component will appear in your documents
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="content" className="mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="style">Style</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4 mt-4">
            {renderComponentSpecificConfig()}
          </TabsContent>

          <TabsContent value="style" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Text Alignment</Label>
                <Select
                  value={config.style?.textAlign || 'left'}
                  onValueChange={(value: 'left' | 'center' | 'right') => updateStyle('textAlign', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="left">Left</SelectItem>
                    <SelectItem value="center">Center</SelectItem>
                    <SelectItem value="right">Right</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Text Color</Label>
                <Input
                  type="color"
                  value={config.style?.color || '#000000'}
                  onChange={(e) => updateStyle('color', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Background Color</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    type="color"
                    value={config.style?.backgroundColor || '#ffffff'}
                    onChange={(e) => updateStyle('backgroundColor', e.target.value)}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateStyle('backgroundColor', 'transparent')}
                  >
                    Transparent
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Padding (px)</Label>
                <Input
                  value={config.style?.padding || '8'}
                  onChange={(e) => updateStyle('padding', e.target.value)}
                  placeholder="8"
                />
              </div>

              <div className="space-y-2">
                <Label>Margin (px)</Label>
                <Input
                  value={config.style?.margin || '0'}
                  onChange={(e) => updateStyle('margin', e.target.value)}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label>Border</Label>
                <Input
                  value={config.style?.border || ''}
                  onChange={(e) => updateStyle('border', e.target.value)}
                  placeholder="1px solid #e5e7eb"
                />
                <p className="text-xs text-gray-500">Example: 1px solid #e5e7eb</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="mt-4">
            <Card className="p-6 bg-white">
              <div className="mb-3 flex items-center space-x-2 text-sm text-gray-600">
                <Eye className="w-4 h-4" />
                <span>Live Preview</span>
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
                <TemplatePreview component={config} />
              </div>
              <p className="text-xs text-gray-500 mt-3">
                This preview shows how the component will appear with sample data
              </p>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end space-x-2 mt-6">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Configuration
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
