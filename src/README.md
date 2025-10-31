# Invoice Master - Professional Invoicing Application

A comprehensive invoicing application with customizable templates, built with React, TypeScript, and Supabase.

## Features Implemented

### ✅ Core Functionality

1. **User Authentication**
   - Sign up and sign in with email/password
   - Secure session management with Supabase Auth
   - Protected routes requiring authentication

2. **Dashboard**
   - Revenue and financial statistics
   - Outstanding balance tracking
   - Overdue invoice alerts
   - Recent documents overview
   - Quick action cards

3. **Client Management**
   - Create, read, update, and delete clients
   - Store comprehensive client information:
     - Company details
     - Contact information
     - Billing and shipping addresses
     - Tax ID and payment terms
   - Search and filter functionality
   - Client database with full CRUD operations

4. **Article/Product Management**
   - Manage product and service catalog
   - Track SKU, pricing, tax rates
   - Categorize articles
   - Quick add to invoices
   - Search and filter capabilities

5. **Document Management**
   - Support for three document types:
     - Invoices
     - Quotes (Devis)
     - Purchase Orders (Bon de Commande)
   - Automatic document numbering
   - Status tracking (draft, sent, paid, overdue, etc.)
   - Document date and due date management
   - Line items with quantity, price, and tax calculations
   - Notes and terms & conditions

6. **Recurring Invoices**
   - Automated recurring billing
   - Flexible frequency options:
     - Daily (every X days)
     - Weekly (every X weeks)
     - Monthly (every X months)
   - Start and end date configuration
   - Auto-send and email notification settings
   - Pause/resume functionality
   - Next generation date tracking

7. **Template Builder** (Core Feature)
   - Drag-and-drop interface for template customization
   - Section-based structure (Header, Body, Footer)
   - Row and column layout system
   - Component library including:
     - Company Information
     - Client Information
     - Document Details
     - Line Items Table
     - Totals
     - Notes
     - Text blocks
     - Dividers
   - Real-time template editing
   - Save and load custom templates

8. **Document Creator**
   - Comprehensive invoice creation interface
   - Client and article selection
   - Line item management with automatic calculations
   - Subtotal, tax, and total calculations
   - Save as draft or send
   - View and edit existing documents

## Technical Architecture

### Frontend
- **React** with TypeScript for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** components for consistent UI
- **@dnd-kit** for drag-and-drop functionality
- **Lucide React** for icons
- **Sonner** for toast notifications

### Backend
- **Supabase** for authentication and database
- **Hono** web framework for Edge Functions
- **Key-Value Store** for data persistence
- RESTful API architecture

### Data Structure
```
Users
├── Clients
├── Articles
├── Documents (Invoices/Quotes/POs)
├── Templates
├── Recurring Invoices
└── Settings
```

## API Endpoints

### Authentication
- `POST /auth/signup` - Create new user account

### Clients
- `GET /clients` - Get all clients
- `GET /clients/:id` - Get single client
- `POST /clients` - Create client
- `PUT /clients/:id` - Update client
- `DELETE /clients/:id` - Delete client

### Articles
- `GET /articles` - Get all articles
- `POST /articles` - Create article
- `PUT /articles/:id` - Update article
- `DELETE /articles/:id` - Delete article

### Documents
- `GET /documents` - Get all documents
- `GET /documents/:id` - Get single document
- `POST /documents` - Create document
- `PUT /documents/:id` - Update document
- `DELETE /documents/:id` - Delete document

### Templates
- `GET /templates` - Get all templates
- `POST /templates` - Create template
- `PUT /templates/:id` - Update template
- `DELETE /templates/:id` - Delete template

### Recurring Invoices
- `GET /recurring-invoices` - Get all recurring invoices
- `POST /recurring-invoices` - Create recurring invoice
- `PUT /recurring-invoices/:id` - Update recurring invoice
- `DELETE /recurring-invoices/:id` - Delete recurring invoice

### Settings
- `GET /settings` - Get user settings
- `PUT /settings` - Update user settings

## Usage Instructions

### Getting Started

1. **Sign Up**
   - Create a new account with your email and password
   - Account is automatically confirmed for development

2. **Set Up Clients**
   - Navigate to Clients section
   - Add your customers with their contact and billing information

3. **Add Products/Services**
   - Go to Articles section
   - Create your product or service catalog
   - Set pricing and tax rates

4. **Create Your First Invoice**
   - Click "New Invoice" from Dashboard
   - Select a client
   - Add line items from your catalog or manually
   - Save as draft or send

5. **Customize Templates** (Optional)
   - Navigate to Templates section
   - Use drag-and-drop to customize your invoice layout
   - Add or remove components
   - Save your custom template

6. **Set Up Recurring Billing** (Optional)
   - Go to Recurring section
   - Create automated invoice schedules
   - Set frequency and duration
   - Configure auto-send options

## Future Enhancements

### Phase 2 (Suggested)
- PDF generation and export
- Email delivery integration
- Payment gateway integration
- Client portal for online payments
- Advanced reporting and analytics
- Multi-currency support
- File attachments

### Phase 3 (Suggested)
- Accounting software integrations
- Mobile applications
- Team collaboration features
- API for third-party developers
- Advanced automation with AI
- White-label solution

## Data Persistence

All data is stored securely in Supabase using a key-value store structure:
- `client:userId:clientId` - Client records
- `article:userId:articleId` - Article records
- `document:userId:documentId` - Document records
- `template:userId:templateId` - Template records
- `recurring:userId:recurringId` - Recurring invoice schedules
- `settings:userId` - User settings
- `counter:userId:documentType` - Document number counters

## Security Notes

⚠️ **Important**: This application is designed for prototyping and development purposes. For production use, additional security measures should be implemented:

- Do not store sensitive financial data without proper encryption
- Implement rate limiting and request throttling
- Add input sanitization and validation
- Enable proper CORS policies
- Implement audit logging
- Add data backup strategies
- Comply with data protection regulations (GDPR, etc.)

## Support

For issues or questions, please refer to the codebase documentation and inline comments.

---

**Built with ❤️ using Figma Make**
