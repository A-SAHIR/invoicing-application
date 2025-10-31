import React from 'react';
import type { ComponentConfig } from '../types';

interface TemplatePreviewProps {
  component: ComponentConfig;
}

export function TemplatePreview({ component }: TemplatePreviewProps) {
  const style = {
    textAlign: component.style?.textAlign || 'left',
    color: component.style?.color || '#000000',
    backgroundColor: component.style?.backgroundColor !== 'transparent' ? component.style?.backgroundColor : undefined,
    padding: component.style?.padding ? `${component.style.padding}px` : '8px',
    margin: component.style?.margin ? `${component.style.margin}px` : '0',
    border: component.style?.border || undefined,
  };

  const renderCompanyInfo = () => (
    <div style={style as any} className="space-y-2">
      {component.visibleFields?.logo && (
        <div className="w-24 h-24 bg-gray-200 flex items-center justify-center text-sm text-gray-500">
          Logo
        </div>
      )}
      {component.visibleFields?.name && (
        <p className="font-bold">Acme Corporation</p>
      )}
      {component.visibleFields?.address && (
        <p className="text-sm">123 Business St, Suite 100<br />New York, NY 10001</p>
      )}
      {component.visibleFields?.phone && <p className="text-sm">Phone: (555) 123-4567</p>}
      {component.visibleFields?.email && <p className="text-sm">Email: info@acme.com</p>}
      {component.visibleFields?.website && <p className="text-sm">www.acme.com</p>}
      {component.visibleFields?.taxId && <p className="text-sm">Tax ID: 12-3456789</p>}
    </div>
  );

  const renderClientInfo = () => (
    <div style={style as any} className="space-y-2">
      {component.properties?.showTitle !== false && (
        <p className="font-bold">{component.properties?.title || 'Bill To'}</p>
      )}
      {component.visibleFields?.companyName && <p>Client Company Inc.</p>}
      {component.visibleFields?.contactPerson && <p className="text-sm">John Smith</p>}
      {component.visibleFields?.address && (
        <p className="text-sm">456 Client Ave<br />Los Angeles, CA 90001</p>
      )}
      {component.visibleFields?.email && <p className="text-sm">john@client.com</p>}
      {component.visibleFields?.phone && <p className="text-sm">(555) 987-6543</p>}
    </div>
  );

  const renderDocumentDetails = () => (
    <div style={style as any} className="space-y-1">
      {component.visibleFields?.documentNumber && (
        <p><span className="font-medium">{component.properties?.numberLabel || 'Invoice #'}:</span> INV-00001</p>
      )}
      {component.visibleFields?.documentDate && (
        <p><span className="font-medium">{component.properties?.dateLabel || 'Date'}:</span> 10/25/2025</p>
      )}
      {component.visibleFields?.dueDate && (
        <p><span className="font-medium">{component.properties?.dueDateLabel || 'Due Date'}:</span> 11/24/2025</p>
      )}
      {component.visibleFields?.paymentTerms && (
        <p><span className="font-medium">Terms:</span> Net 30</p>
      )}
    </div>
  );

  const renderLineItems = () => {
    const headers = [
      { key: 'description', label: component.properties?.descriptionHeader || 'Description', visible: component.visibleFields?.description ?? true },
      { key: 'quantity', label: component.properties?.quantityHeader || 'Qty', visible: component.visibleFields?.quantity ?? true },
      { key: 'unitPrice', label: component.properties?.priceHeader || 'Price', visible: component.visibleFields?.unitPrice ?? true },
      { key: 'total', label: component.properties?.totalHeader || 'Total', visible: component.visibleFields?.total ?? true },
    ].filter(h => h.visible);

    return (
      <div style={style as any}>
        <table className="w-full text-sm">
          <thead className="border-b">
            <tr>
              {headers.map(h => (
                <th key={h.key} className="text-left p-2">{h.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className={component.properties?.alternatingRows ? 'bg-gray-50' : ''}>
              {headers.map(h => (
                <td key={h.key} className="p-2">
                  {h.key === 'description' && 'Web Design Services'}
                  {h.key === 'quantity' && '10'}
                  {h.key === 'unitPrice' && '$150.00'}
                  {h.key === 'total' && '$1,500.00'}
                </td>
              ))}
            </tr>
            <tr>
              {headers.map(h => (
                <td key={h.key} className="p-2">
                  {h.key === 'description' && 'Consulting'}
                  {h.key === 'quantity' && '5'}
                  {h.key === 'unitPrice' && '$200.00'}
                  {h.key === 'total' && '$1,000.00'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  const renderTotals = () => {
    const currencySymbol = component.properties?.currencySymbol || '$';
    const decimals = component.properties?.decimals || 2;

    return (
      <div style={style as any} className="space-y-1 max-w-xs ml-auto">
        {component.visibleFields?.subtotal !== false && (
          <div className="flex justify-between">
            <span>{component.properties?.subtotalLabel || 'Subtotal'}:</span>
            <span>{currencySymbol}2,500.{decimals === 0 ? '00' : '00'}</span>
          </div>
        )}
        {component.visibleFields?.tax !== false && (
          <div className="flex justify-between">
            <span>{component.properties?.taxLabel || 'Tax'}:</span>
            <span>{currencySymbol}250.{decimals === 0 ? '00' : '00'}</span>
          </div>
        )}
        {component.visibleFields?.total !== false && (
          <div className="flex justify-between border-t pt-1 font-bold">
            <span>{component.properties?.totalLabel || 'Total'}:</span>
            <span>{currencySymbol}2,750.{decimals === 0 ? '00' : '00'}</span>
          </div>
        )}
      </div>
    );
  };

  const renderNotes = () => (
    <div style={style as any} className="space-y-2">
      {component.properties?.showTitle !== false && (
        <p className="font-medium">{component.properties?.title || 'Notes'}</p>
      )}
      <p className="text-sm">
        {component.properties?.defaultContent || 'Thank you for your business!'}
      </p>
    </div>
  );

  const renderText = () => {
    const sizeClass = {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
    }[component.properties?.textSize || 'base'];

    return (
      <div style={style as any} className={sizeClass}>
        {component.properties?.content || 'Enter your text here...'}
      </div>
    );
  };

  const renderDivider = () => {
    const thickness = component.properties?.thickness || 1;
    const lineStyle = component.properties?.lineStyle || 'solid';
    const spacing = component.properties?.spacing || 16;

    return (
      <div style={{ margin: `${spacing}px 0`, ...style as any }}>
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

  switch (component.type) {
    case 'company-info':
      return renderCompanyInfo();
    case 'client-info':
      return renderClientInfo();
    case 'document-details':
      return renderDocumentDetails();
    case 'line-items':
      return renderLineItems();
    case 'totals':
      return renderTotals();
    case 'notes':
      return renderNotes();
    case 'text':
      return renderText();
    case 'divider':
      return renderDivider();
    default:
      return <div style={style as any}>Component preview not available</div>;
  }
}
