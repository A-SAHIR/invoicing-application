import React from 'react';
import type { Template, ComponentConfig, Document, Client, UserSettings } from '../types';

interface DocumentRendererProps {
  template: Template | null;
  document: Partial<Document>;
  client: Client | null;
  settings: UserSettings | null;
  className?: string;
  showShadow?: boolean;
}

export function DocumentRenderer({ template, document, client, settings, className, showShadow = true }: DocumentRendererProps) {
  if (!template) {
    return (
      <div className="bg-white p-8 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center min-h-[600px]">
        <p className="text-gray-500">No template selected</p>
      </div>
    );
  }

  const renderComponent = (component: ComponentConfig) => {
    const style: React.CSSProperties = {
      textAlign: component.style?.textAlign || 'left',
      color: component.style?.color || '#000000',
      backgroundColor: component.style?.backgroundColor !== 'transparent' ? component.style?.backgroundColor : undefined,
      padding: component.style?.padding ? `${component.style.padding}px` : '8px',
      margin: component.style?.margin ? `${component.style.margin}px` : '0',
      border: component.style?.border || undefined,
    };

    switch (component.type) {
      case 'company-info':
        return renderCompanyInfo(component, style);
      case 'client-info':
        return renderClientInfo(component, style);
      case 'document-details':
        return renderDocumentDetails(component, style);
      case 'line-items':
        return renderLineItems(component, style);
      case 'totals':
        return renderTotals(component, style);
      case 'notes':
        return renderNotes(component, style);
      case 'text':
        return renderText(component, style);
      case 'divider':
        return renderDivider(component, style);
      default:
        return null;
    }
  };

  const renderCompanyInfo = (component: ComponentConfig, style: React.CSSProperties) => {
    const companyInfo = settings?.companyInfo;
    const visible = (field: string) => component.visibleFields?.[field] ?? true;
    
    return (
      <div style={style} className="space-y-1">
        {visible('logo') && companyInfo?.logo && (
          <div className={`mb-2 ${component.properties?.logoBorder ? 'border p-2 inline-block' : ''}`}>
            <img src={companyInfo.logo} alt="Company Logo" className="h-16 w-auto" />
          </div>
        )}
        {visible('name') && (
          <p className="font-bold text-lg">{companyInfo?.name || 'Your Company Name'}</p>
        )}
        {visible('address') && companyInfo?.address && (
          <div className="text-sm">
            <p>{companyInfo.address.line1}</p>
            {companyInfo.address.line2 && <p>{companyInfo.address.line2}</p>}
            <p>{companyInfo.address.city}, {companyInfo.address.postalCode}</p>
            <p>{companyInfo.address.country}</p>
          </div>
        )}
        {visible('phone') && companyInfo?.phone && (
          <p className="text-sm">Phone: {companyInfo.phone}</p>
        )}
        {visible('email') && companyInfo?.email && (
          <p className="text-sm">Email: {companyInfo.email}</p>
        )}
        {visible('website') && companyInfo?.website && (
          <p className="text-sm">{companyInfo.website}</p>
        )}
        {visible('taxId') && companyInfo?.taxId && (
          <p className="text-sm">Tax ID: {companyInfo.taxId}</p>
        )}
        {visible('registrationNumber') && companyInfo?.registrationNumber && (
          <p className="text-sm">Reg No: {companyInfo.registrationNumber}</p>
        )}
      </div>
    );
  };

  const renderClientInfo = (component: ComponentConfig, style: React.CSSProperties) => {
    const visible = (field: string) => component.visibleFields?.[field] ?? true;
    
    return (
      <div style={style} className="space-y-1">
        {component.properties?.showTitle !== false && (
          <p className="font-bold mb-2">{component.properties?.title || 'Bill To'}</p>
        )}
        {visible('companyName') && (
          <p className="font-medium">{client?.companyName || 'Client Company Name'}</p>
        )}
        {visible('contactPerson') && client?.contactPerson && (
          <p className="text-sm">{client.contactPerson}</p>
        )}
        {visible('address') && client?.billingAddress && (
          <div className="text-sm">
            <p>{client.billingAddress.line1}</p>
            {client.billingAddress.line2 && <p>{client.billingAddress.line2}</p>}
            <p>{client.billingAddress.city}, {client.billingAddress.postalCode}</p>
            <p>{client.billingAddress.country}</p>
          </div>
        )}
        {visible('email') && client?.email && (
          <p className="text-sm">{client.email}</p>
        )}
        {visible('phone') && client?.phone && (
          <p className="text-sm">{client.phone}</p>
        )}
        {visible('taxId') && client?.taxId && (
          <p className="text-sm">Tax ID: {client.taxId}</p>
        )}
      </div>
    );
  };

  const renderDocumentDetails = (component: ComponentConfig, style: React.CSSProperties) => {
    const formatDate = (dateStr: string | undefined) => {
      if (!dateStr) return 'N/A';
      const date = new Date(dateStr);
      const format = component.properties?.dateFormat || 'MM/DD/YYYY';
      
      switch (format) {
        case 'DD/MM/YYYY':
          return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
        case 'YYYY-MM-DD':
          return date.toISOString().split('T')[0];
        case 'MMM DD, YYYY':
          return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        default: // MM/DD/YYYY
          return `${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}/${date.getFullYear()}`;
      }
    };

    const getDocumentLabel = () => {
      if (component.properties?.numberLabel) return component.properties.numberLabel;
      switch (document.type) {
        case 'quote': return 'Quote #';
        case 'purchase_order': return 'PO #';
        default: return 'Invoice #';
      }
    };

    const visible = (field: string) => component.visibleFields?.[field] ?? true;

    return (
      <div style={style} className="space-y-1 text-sm">
        {visible('documentNumber') && (
          <p><span className="font-medium">{getDocumentLabel()}</span> {document.documentNumber || 'DRAFT'}</p>
        )}
        {visible('documentDate') && (
          <p><span className="font-medium">{component.properties?.dateLabel || 'Date'}:</span> {formatDate(document.documentDate)}</p>
        )}
        {visible('dueDate') && document.dueDate && (
          <p><span className="font-medium">{component.properties?.dueDateLabel || 'Due Date'}:</span> {formatDate(document.dueDate)}</p>
        )}
        {visible('paymentTerms') && document.paymentTerms && (
          <p><span className="font-medium">Payment Terms:</span> {document.paymentTerms}</p>
        )}
        {visible('referenceNumber') && document.referenceNumber && (
          <p><span className="font-medium">Reference:</span> {document.referenceNumber}</p>
        )}
        {visible('poNumber') && document.poNumber && (
          <p><span className="font-medium">PO Number:</span> {document.poNumber}</p>
        )}
      </div>
    );
  };

  const renderLineItems = (component: ComponentConfig, style: React.CSSProperties) => {
    const lineItems = document.lineItems || [];
    const currencySymbol = settings?.currency || '$';

    const columns = [
      { key: 'description', label: component.properties?.descriptionHeader || 'Description', visible: component.visibleFields?.description ?? true, align: 'left' },
      { key: 'quantity', label: component.properties?.quantityHeader || 'Qty', visible: component.visibleFields?.quantity ?? true, align: 'center' },
      { key: 'unitPrice', label: component.properties?.priceHeader || 'Price', visible: component.visibleFields?.unitPrice ?? true, align: 'right' },
      { key: 'taxRate', label: 'Tax %', visible: component.visibleFields?.taxRate ?? false, align: 'center' },
      { key: 'discount', label: 'Discount', visible: component.visibleFields?.discount ?? false, align: 'right' },
      { key: 'total', label: component.properties?.totalHeader || 'Total', visible: component.visibleFields?.total ?? true, align: 'right' },
    ].filter(col => col.visible);

    const showBorders = component.properties?.showBorders ?? true;
    const alternatingRows = component.properties?.alternatingRows ?? true;

    return (
      <div style={style}>
        <table className={`w-full text-sm ${showBorders ? 'border-collapse' : ''}`}>
          <thead>
            <tr className={showBorders ? 'border-b-2 border-gray-300' : 'border-b border-gray-200'}>
              {columns.map(col => (
                <th 
                  key={col.key} 
                  className={`p-2 font-medium ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}
                  style={{ textAlign: col.align as any }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lineItems.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-4 text-center text-gray-500">
                  No line items added yet
                </td>
              </tr>
            ) : (
              lineItems.map((item, index) => (
                <tr 
                  key={item.id || index}
                  className={`${showBorders ? 'border-b border-gray-200' : ''} ${alternatingRows && index % 2 === 1 ? 'bg-gray-50' : ''}`}
                >
                  {columns.map(col => (
                    <td 
                      key={col.key} 
                      className={`p-2 ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}
                      style={{ textAlign: col.align as any }}
                    >
                      {col.key === 'description' && item.description}
                      {col.key === 'quantity' && item.quantity}
                      {col.key === 'unitPrice' && `${currencySymbol}${item.unitPrice.toFixed(2)}`}
                      {col.key === 'taxRate' && `${item.taxRate}%`}
                      {col.key === 'discount' && item.discount ? `${item.discount}%` : '-'}
                      {col.key === 'total' && `${currencySymbol}${item.total.toFixed(2)}`}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  };

  const renderTotals = (component: ComponentConfig, style: React.CSSProperties) => {
    const currencySymbol = component.properties?.currencySymbol || settings?.currency || '$';
    const decimals = component.properties?.decimals ?? 2;

    const formatAmount = (amount: number) => {
      return `${currencySymbol}${amount.toFixed(decimals)}`;
    };

    const subtotal = document.subtotal || 0;
    const taxAmount = document.taxAmount || 0;
    const total = document.total || 0;
    const amountPaid = document.amountPaid || 0;
    const balanceDue = document.balanceDue || total;

    return (
      <div style={style} className="space-y-1 max-w-xs ml-auto text-sm">
        {component.visibleFields?.subtotal !== false && (
          <div className="flex justify-between">
            <span>{component.properties?.subtotalLabel || 'Subtotal'}:</span>
            <span>{formatAmount(subtotal)}</span>
          </div>
        )}
        {component.visibleFields?.discount && (
          <div className="flex justify-between">
            <span>Discount:</span>
            <span>-{formatAmount(0)}</span>
          </div>
        )}
        {component.visibleFields?.tax !== false && (
          <div className="flex justify-between">
            <span>{component.properties?.taxLabel || 'Tax'}:</span>
            <span>{formatAmount(taxAmount)}</span>
          </div>
        )}
        {component.visibleFields?.shipping && (
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span>{formatAmount(0)}</span>
          </div>
        )}
        {component.visibleFields?.total !== false && (
          <div className="flex justify-between pt-2 border-t font-bold">
            <span>{component.properties?.totalLabel || 'Total'}:</span>
            <span>{formatAmount(total)}</span>
          </div>
        )}
        {component.visibleFields?.amountPaid && amountPaid > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Amount Paid:</span>
            <span>-{formatAmount(amountPaid)}</span>
          </div>
        )}
        {component.visibleFields?.balanceDue && (
          <div className="flex justify-between pt-1 border-t font-bold text-lg">
            <span>Balance Due:</span>
            <span>{formatAmount(balanceDue)}</span>
          </div>
        )}
      </div>
    );
  };

  const renderNotes = (component: ComponentConfig, style: React.CSSProperties) => {
    const content = document.notes || component.properties?.defaultContent || '';
    
    if (!content && !component.properties?.showTitle) return null;

    return (
      <div style={style} className="space-y-2">
        {component.properties?.showTitle !== false && (
          <p className="font-medium">{component.properties?.title || 'Notes'}</p>
        )}
        {content && <p className="text-sm whitespace-pre-wrap">{content}</p>}
      </div>
    );
  };

  const renderText = (component: ComponentConfig, style: React.CSSProperties) => {
    const content = component.properties?.content || '';
    const sizeClass = {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
    }[component.properties?.textSize || 'base'];

    return (
      <div style={style} className={sizeClass}>
        {content}
      </div>
    );
  };

  const renderDivider = (component: ComponentConfig, style: React.CSSProperties) => {
    const thickness = component.properties?.thickness || 1;
    const lineStyle = component.properties?.lineStyle || 'solid';
    const spacing = component.properties?.spacing || 16;

    return (
      <div style={{ margin: `${spacing}px 0`, ...style }}>
        <hr 
          style={{ 
            borderWidth: `${thickness}px 0 0 0`,
            borderStyle: lineStyle,
            borderColor: component.style?.color || '#e5e7eb'
          }} 
        />
      </div>
    );
  };

  const renderSection = (section: 'header' | 'body' | 'footer') => {
    const rows = template.sections[section];
    
    return (
      <div className="space-y-4">
        {rows.map((row) => (
          <div 
            key={row.id} 
            className="grid gap-4"
            style={{ 
              gridTemplateColumns: row.columns.map(col => `${col.width}%`).join(' '),
              backgroundColor: row.backgroundColor || undefined,
              padding: row.spacing || undefined,
            }}
          >
            {row.columns.map((column) => (
              <div key={column.id} className="space-y-3">
                {column.components.map((component) => (
                  <div key={component.id}>
                    {renderComponent(component)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  };

  const globalStyles = template.globalStyles || {};
  const pageStyle: React.CSSProperties = {
    fontFamily: globalStyles.fontFamily || 'system-ui, -apple-system, sans-serif',
    backgroundColor: 'white',
    padding: '48px',
  };

  const wrapperClasses = `bg-white ${showShadow ? 'shadow-lg rounded-lg' : ''} overflow-hidden ${className || ''}`;

  return (
    <div className={wrapperClasses} style={pageStyle}>
      {/* Header Section */}
      <div className="mb-6">
        {renderSection('header')}
      </div>

      {/* Body Section */}
      <div className="mb-6">
        {renderSection('body')}
      </div>

      {/* Footer Section */}
      <div>
        {renderSection('footer')}
      </div>
    </div>
  );
}
