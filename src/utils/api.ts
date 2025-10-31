import { projectId, publicAnonKey } from './supabase/info';
import type { Client, Article, Document, Template, RecurringInvoice, UserSettings } from '../types';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-4f1ea848`;

let authToken: string | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
}

export function getAuthToken() {
  return authToken;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers as Record<string, string>,
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  } else {
    headers['Authorization'] = `Bearer ${publicAnonKey}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `Request failed with status ${response.status}`);
  }

  return response.json();
}

// Auth API
export async function signup(email: string, password: string, name: string) {
  return apiRequest<{ success: boolean; user: any }>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
}

// Clients API
export async function getClients(): Promise<{ clients: Client[] }> {
  return apiRequest<{ clients: Client[] }>('/clients');
}

export async function getClient(id: string): Promise<{ client: Client }> {
  return apiRequest<{ client: Client }>(`/clients/${id}`);
}

export async function createClient(client: Partial<Client>): Promise<{ client: Client }> {
  return apiRequest<{ client: Client }>('/clients', {
    method: 'POST',
    body: JSON.stringify(client),
  });
}

export async function updateClient(id: string, updates: Partial<Client>): Promise<{ client: Client }> {
  return apiRequest<{ client: Client }>(`/clients/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteClient(id: string): Promise<{ success: boolean }> {
  return apiRequest<{ success: boolean }>(`/clients/${id}`, {
    method: 'DELETE',
  });
}

// Articles API
export async function getArticles(): Promise<{ articles: Article[] }> {
  return apiRequest<{ articles: Article[] }>('/articles');
}

export async function createArticle(article: Partial<Article>): Promise<{ article: Article }> {
  return apiRequest<{ article: Article }>('/articles', {
    method: 'POST',
    body: JSON.stringify(article),
  });
}

export async function updateArticle(id: string, updates: Partial<Article>): Promise<{ article: Article }> {
  return apiRequest<{ article: Article }>(`/articles/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteArticle(id: string): Promise<{ success: boolean }> {
  return apiRequest<{ success: boolean }>(`/articles/${id}`, {
    method: 'DELETE',
  });
}

// Documents API
export async function getDocuments(): Promise<{ documents: Document[] }> {
  return apiRequest<{ documents: Document[] }>('/documents');
}

export async function getDocument(id: string): Promise<{ document: Document }> {
  return apiRequest<{ document: Document }>(`/documents/${id}`);
}

export async function createDocument(document: Partial<Document>): Promise<{ document: Document }> {
  return apiRequest<{ document: Document }>('/documents', {
    method: 'POST',
    body: JSON.stringify(document),
  });
}

export async function updateDocument(id: string, updates: Partial<Document>): Promise<{ document: Document }> {
  return apiRequest<{ document: Document }>(`/documents/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteDocument(id: string): Promise<{ success: boolean }> {
  return apiRequest<{ success: boolean }>(`/documents/${id}`, {
    method: 'DELETE',
  });
}

// Templates API
export async function getTemplates(): Promise<{ templates: Template[] }> {
  return apiRequest<{ templates: Template[] }>('/templates');
}

export async function createTemplate(template: Partial<Template>): Promise<{ template: Template }> {
  return apiRequest<{ template: Template }>('/templates', {
    method: 'POST',
    body: JSON.stringify(template),
  });
}

export async function updateTemplate(id: string, updates: Partial<Template>): Promise<{ template: Template }> {
  return apiRequest<{ template: Template }>(`/templates/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteTemplate(id: string): Promise<{ success: boolean }> {
  return apiRequest<{ success: boolean }>(`/templates/${id}`, {
    method: 'DELETE',
  });
}

// Recurring Invoices API
export async function getRecurringInvoices(): Promise<{ recurringInvoices: RecurringInvoice[] }> {
  return apiRequest<{ recurringInvoices: RecurringInvoice[] }>('/recurring-invoices');
}

export async function createRecurringInvoice(recurring: Partial<RecurringInvoice>): Promise<{ recurring: RecurringInvoice }> {
  return apiRequest<{ recurring: RecurringInvoice }>('/recurring-invoices', {
    method: 'POST',
    body: JSON.stringify(recurring),
  });
}

export async function updateRecurringInvoice(id: string, updates: Partial<RecurringInvoice>): Promise<{ recurring: RecurringInvoice }> {
  return apiRequest<{ recurring: RecurringInvoice }>(`/recurring-invoices/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteRecurringInvoice(id: string): Promise<{ success: boolean }> {
  return apiRequest<{ success: boolean }>(`/recurring-invoices/${id}`, {
    method: 'DELETE',
  });
}

// Settings API
export async function getSettings(): Promise<{ settings: UserSettings }> {
  return apiRequest<{ settings: UserSettings }>('/settings');
}

export async function updateSettings(updates: Partial<UserSettings>): Promise<{ settings: UserSettings }> {
  return apiRequest<{ settings: UserSettings }>('/settings', {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}
