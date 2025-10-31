import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Helper to get authenticated user
async function getAuthenticatedUser(request: Request) {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );
  
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return null;
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user?.id) {
    return null;
  }
  
  return user.id;
}

// Health check endpoint
app.get("/make-server-4f1ea848/health", (c) => {
  return c.json({ status: "ok" });
});

// ===== AUTH ROUTES =====

// Sign up new user
app.post("/make-server-4f1ea848/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }
    
    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log('Signup exception:', error);
    return c.json({ error: 'Failed to sign up user' }, 500);
  }
});

// ===== CLIENT ROUTES =====

// Get all clients for a user
app.get("/make-server-4f1ea848/clients", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const clients = await kv.getByPrefix(`client:${userId}:`);
    return c.json({ clients });
  } catch (error) {
    console.log('Error fetching clients:', error);
    return c.json({ error: 'Failed to fetch clients' }, 500);
  }
});

// Get single client
app.get("/make-server-4f1ea848/clients/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const clientId = c.req.param('id');
  
  try {
    const client = await kv.get(`client:${userId}:${clientId}`);
    if (!client) {
      return c.json({ error: 'Client not found' }, 404);
    }
    return c.json({ client });
  } catch (error) {
    console.log('Error fetching client:', error);
    return c.json({ error: 'Failed to fetch client' }, 500);
  }
});

// Create client
app.post("/make-server-4f1ea848/clients", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const clientData = await c.req.json();
    const clientId = crypto.randomUUID();
    const client = {
      id: clientId,
      ...clientData,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`client:${userId}:${clientId}`, client);
    return c.json({ client });
  } catch (error) {
    console.log('Error creating client:', error);
    return c.json({ error: 'Failed to create client' }, 500);
  }
});

// Update client
app.put("/make-server-4f1ea848/clients/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const clientId = c.req.param('id');
  
  try {
    const existingClient = await kv.get(`client:${userId}:${clientId}`);
    if (!existingClient) {
      return c.json({ error: 'Client not found' }, 404);
    }
    
    const updates = await c.req.json();
    const client = {
      ...existingClient,
      ...updates,
      id: clientId,
      userId,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`client:${userId}:${clientId}`, client);
    return c.json({ client });
  } catch (error) {
    console.log('Error updating client:', error);
    return c.json({ error: 'Failed to update client' }, 500);
  }
});

// Delete client
app.delete("/make-server-4f1ea848/clients/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const clientId = c.req.param('id');
  
  try {
    await kv.del(`client:${userId}:${clientId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting client:', error);
    return c.json({ error: 'Failed to delete client' }, 500);
  }
});

// ===== ARTICLE ROUTES =====

// Get all articles for a user
app.get("/make-server-4f1ea848/articles", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const articles = await kv.getByPrefix(`article:${userId}:`);
    return c.json({ articles });
  } catch (error) {
    console.log('Error fetching articles:', error);
    return c.json({ error: 'Failed to fetch articles' }, 500);
  }
});

// Create article
app.post("/make-server-4f1ea848/articles", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const articleData = await c.req.json();
    const articleId = crypto.randomUUID();
    const article = {
      id: articleId,
      ...articleData,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`article:${userId}:${articleId}`, article);
    return c.json({ article });
  } catch (error) {
    console.log('Error creating article:', error);
    return c.json({ error: 'Failed to create article' }, 500);
  }
});

// Update article
app.put("/make-server-4f1ea848/articles/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const articleId = c.req.param('id');
  
  try {
    const existingArticle = await kv.get(`article:${userId}:${articleId}`);
    if (!existingArticle) {
      return c.json({ error: 'Article not found' }, 404);
    }
    
    const updates = await c.req.json();
    const article = {
      ...existingArticle,
      ...updates,
      id: articleId,
      userId,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`article:${userId}:${articleId}`, article);
    return c.json({ article });
  } catch (error) {
    console.log('Error updating article:', error);
    return c.json({ error: 'Failed to update article' }, 500);
  }
});

// Delete article
app.delete("/make-server-4f1ea848/articles/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const articleId = c.req.param('id');
  
  try {
    await kv.del(`article:${userId}:${articleId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting article:', error);
    return c.json({ error: 'Failed to delete article' }, 500);
  }
});

// ===== DOCUMENT ROUTES (Invoices, Quotes, Purchase Orders) =====

// Get all documents for a user
app.get("/make-server-4f1ea848/documents", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const documents = await kv.getByPrefix(`document:${userId}:`);
    return c.json({ documents });
  } catch (error) {
    console.log('Error fetching documents:', error);
    return c.json({ error: 'Failed to fetch documents' }, 500);
  }
});

// Get single document
app.get("/make-server-4f1ea848/documents/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const documentId = c.req.param('id');
  
  try {
    const document = await kv.get(`document:${userId}:${documentId}`);
    if (!document) {
      return c.json({ error: 'Document not found' }, 404);
    }
    return c.json({ document });
  } catch (error) {
    console.log('Error fetching document:', error);
    return c.json({ error: 'Failed to fetch document' }, 500);
  }
});

// Create document
app.post("/make-server-4f1ea848/documents", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const documentData = await c.req.json();
    const documentId = crypto.randomUUID();
    
    // Generate document number if not provided
    let documentNumber = documentData.documentNumber;
    if (!documentNumber) {
      const counterKey = `counter:${userId}:${documentData.type}`;
      const counter = await kv.get(counterKey) || 0;
      const nextNumber = counter + 1;
      await kv.set(counterKey, nextNumber);
      
      const prefix = documentData.type === 'invoice' ? 'INV' : 
                     documentData.type === 'quote' ? 'QUO' : 'PO';
      documentNumber = `${prefix}-${String(nextNumber).padStart(5, '0')}`;
    }
    
    const document = {
      id: documentId,
      ...documentData,
      documentNumber,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`document:${userId}:${documentId}`, document);
    return c.json({ document });
  } catch (error) {
    console.log('Error creating document:', error);
    return c.json({ error: 'Failed to create document' }, 500);
  }
});

// Update document
app.put("/make-server-4f1ea848/documents/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const documentId = c.req.param('id');
  
  try {
    const existingDocument = await kv.get(`document:${userId}:${documentId}`);
    if (!existingDocument) {
      return c.json({ error: 'Document not found' }, 404);
    }
    
    const updates = await c.req.json();
    const document = {
      ...existingDocument,
      ...updates,
      id: documentId,
      userId,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`document:${userId}:${documentId}`, document);
    return c.json({ document });
  } catch (error) {
    console.log('Error updating document:', error);
    return c.json({ error: 'Failed to update document' }, 500);
  }
});

// Delete document
app.delete("/make-server-4f1ea848/documents/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const documentId = c.req.param('id');
  
  try {
    await kv.del(`document:${userId}:${documentId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting document:', error);
    return c.json({ error: 'Failed to delete document' }, 500);
  }
});

// ===== TEMPLATE ROUTES =====

// Get all templates for a user
app.get("/make-server-4f1ea848/templates", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const templates = await kv.getByPrefix(`template:${userId}:`);
    return c.json({ templates });
  } catch (error) {
    console.log('Error fetching templates:', error);
    return c.json({ error: 'Failed to fetch templates' }, 500);
  }
});

// Create template
app.post("/make-server-4f1ea848/templates", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const templateData = await c.req.json();
    const templateId = crypto.randomUUID();
    const template = {
      id: templateId,
      ...templateData,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`template:${userId}:${templateId}`, template);
    return c.json({ template });
  } catch (error) {
    console.log('Error creating template:', error);
    return c.json({ error: 'Failed to create template' }, 500);
  }
});

// Update template
app.put("/make-server-4f1ea848/templates/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const templateId = c.req.param('id');
  
  try {
    const existingTemplate = await kv.get(`template:${userId}:${templateId}`);
    if (!existingTemplate) {
      return c.json({ error: 'Template not found' }, 404);
    }
    
    const updates = await c.req.json();
    const template = {
      ...existingTemplate,
      ...updates,
      id: templateId,
      userId,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`template:${userId}:${templateId}`, template);
    return c.json({ template });
  } catch (error) {
    console.log('Error updating template:', error);
    return c.json({ error: 'Failed to update template' }, 500);
  }
});

// Delete template
app.delete("/make-server-4f1ea848/templates/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const templateId = c.req.param('id');
  
  try {
    await kv.del(`template:${userId}:${templateId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting template:', error);
    return c.json({ error: 'Failed to delete template' }, 500);
  }
});

// ===== RECURRING INVOICE ROUTES =====

// Get all recurring invoices for a user
app.get("/make-server-4f1ea848/recurring-invoices", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const recurringInvoices = await kv.getByPrefix(`recurring:${userId}:`);
    return c.json({ recurringInvoices });
  } catch (error) {
    console.log('Error fetching recurring invoices:', error);
    return c.json({ error: 'Failed to fetch recurring invoices' }, 500);
  }
});

// Create recurring invoice
app.post("/make-server-4f1ea848/recurring-invoices", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const recurringData = await c.req.json();
    const recurringId = crypto.randomUUID();
    const recurring = {
      id: recurringId,
      ...recurringData,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'active'
    };
    
    await kv.set(`recurring:${userId}:${recurringId}`, recurring);
    return c.json({ recurring });
  } catch (error) {
    console.log('Error creating recurring invoice:', error);
    return c.json({ error: 'Failed to create recurring invoice' }, 500);
  }
});

// Update recurring invoice
app.put("/make-server-4f1ea848/recurring-invoices/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const recurringId = c.req.param('id');
  
  try {
    const existingRecurring = await kv.get(`recurring:${userId}:${recurringId}`);
    if (!existingRecurring) {
      return c.json({ error: 'Recurring invoice not found' }, 404);
    }
    
    const updates = await c.req.json();
    const recurring = {
      ...existingRecurring,
      ...updates,
      id: recurringId,
      userId,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`recurring:${userId}:${recurringId}`, recurring);
    return c.json({ recurring });
  } catch (error) {
    console.log('Error updating recurring invoice:', error);
    return c.json({ error: 'Failed to update recurring invoice' }, 500);
  }
});

// Delete recurring invoice
app.delete("/make-server-4f1ea848/recurring-invoices/:id", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const recurringId = c.req.param('id');
  
  try {
    await kv.del(`recurring:${userId}:${recurringId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting recurring invoice:', error);
    return c.json({ error: 'Failed to delete recurring invoice' }, 500);
  }
});

// ===== USER SETTINGS ROUTES =====

// Get user settings
app.get("/make-server-4f1ea848/settings", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const settings = await kv.get(`settings:${userId}`) || {};
    return c.json({ settings });
  } catch (error) {
    console.log('Error fetching settings:', error);
    return c.json({ error: 'Failed to fetch settings' }, 500);
  }
});

// Update user settings
app.put("/make-server-4f1ea848/settings", async (c) => {
  const userId = await getAuthenticatedUser(c.req.raw);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  try {
    const updates = await c.req.json();
    const existingSettings = await kv.get(`settings:${userId}`) || {};
    const settings = {
      ...existingSettings,
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`settings:${userId}`, settings);
    return c.json({ settings });
  } catch (error) {
    console.log('Error updating settings:', error);
    return c.json({ error: 'Failed to update settings' }, 500);
  }
});

Deno.serve(app.fetch);