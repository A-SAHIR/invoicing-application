// Type definitions for the Invoicing Application

export interface Client {
  id: string;
  userId?: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  billingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  shippingAddress?: {
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  taxId?: string;
  paymentTerms?: string;
  notes?: string;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Article {
  id: string;
  userId: string;
  name: string;
  description?: string;
  sku?: string;
  unitPrice: number;
  unit: string; // e.g., "piece", "hour", "kg"
  taxRate: number; // percentage
  category?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LineItem {
  id: string;
  articleId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  discount?: number; // percentage or amount
  total: number;
}

export type DocumentType = 'invoice' | 'quote' | 'purchase_order';
export type DocumentStatus = 'draft' | 'sent' | 'paid' | 'partially_paid' | 'overdue' | 'pending' | 'accepted' | 'rejected' | 'expired';

export interface Document {
  id: string;
  userId: string;
  type: DocumentType;
  documentNumber: string;
  status: DocumentStatus;
  clientId: string;
  client?: Client;
  lineItems: LineItem[];
  documentDate: string;
  dueDate?: string;
  expirationDate?: string;
  paymentTerms?: string;
  referenceNumber?: string;
  poNumber?: string;
  subtotal: number;
  taxAmount: number;
  total: number;
  amountPaid?: number;
  balanceDue?: number;
  notes?: string;
  terms?: string;
  templateId?: string;
  createdAt: string;
  updatedAt: string;
}

export type RecurringFrequency = 'daily' | 'weekly' | 'monthly' | 'custom';

export interface RecurringInvoice {
  id: string;
  userId: string;
  clientId: string;
  frequency: RecurringFrequency;
  interval: number; // e.g., every 2 weeks, every 1 month
  startDate: string;
  endDate?: string;
  nextGenerationDate: string;
  lastGenerationDate?: string;
  status: 'active' | 'paused' | 'ended';
  templateData: Partial<Document>;
  autoSend: boolean;
  emailNotification: boolean;
  createdAt: string;
  updatedAt: string;
}

// Template Builder Types

export type ComponentType = 
  | 'company-info' 
  | 'client-info' 
  | 'document-details' 
  | 'line-items' 
  | 'totals' 
  | 'notes' 
  | 'signature' 
  | 'text' 
  | 'image' 
  | 'divider' 
  | 'qrcode';

export interface ComponentConfig {
  id: string;
  type: ComponentType;
  properties: Record<string, any>;
  style?: {
    fontSize?: string;
    fontWeight?: string;
    color?: string;
    backgroundColor?: string;
    textAlign?: 'left' | 'center' | 'right';
    padding?: string;
    margin?: string;
    border?: string;
  };
  visibleFields?: Record<string, boolean>;
}

export interface TemplateColumn {
  id: string;
  width: number; // percentage
  components: ComponentConfig[];
}

export interface TemplateRow {
  id: string;
  columns: TemplateColumn[];
  spacing?: string;
  backgroundColor?: string;
}

export type TemplateSection = 'header' | 'body' | 'footer';

export interface Template {
  id: string;
  userId: string;
  name: string;
  isDefault?: boolean;
  documentType?: DocumentType;
  sections: {
    header: TemplateRow[];
    body: TemplateRow[];
    footer: TemplateRow[];
  };
  globalStyles?: {
    fontFamily?: string;
    primaryColor?: string;
    secondaryColor?: string;
    pageSize?: 'A4' | 'Letter' | 'Custom';
    pageOrientation?: 'portrait' | 'landscape';
    margins?: {
      top: string;
      right: string;
      bottom: string;
      left: string;
    };
  };
  createdAt: string;
  updatedAt: string;
}

export interface UserSettings {
  companyInfo?: {
    name: string;
    logo?: string;
    address: {
      line1: string;
      line2?: string;
      city: string;
      state?: string;
      postalCode: string;
      country: string;
    };
    phone?: string;
    email?: string;
    website?: string;
    taxId?: string;
    registrationNumber?: string;
  };
  defaultTemplate?: string;
  currency?: string;
  dateFormat?: string;
  taxRate?: number;
  taxSettings?: {
    defaultTaxRate: number;
    taxLabel: string;
  };
  updatedAt?: string;
}
