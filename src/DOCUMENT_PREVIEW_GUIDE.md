# Document Preview Guide

## Overview

The Invoice Creator now includes a powerful real-time preview feature that shows exactly how your document will look when printed or exported to PDF, using your configured templates.

## How to Use the Preview

### 1. Create or Edit a Document

1. Navigate to **Documents** → **New Document** (or edit an existing one)
2. You'll see two tabs at the top: **Edit** and **Preview**

### 2. Edit Tab - Document Creation

Fill out your document details:

**Required Fields:**
- **Document Type**: Invoice, Quote, or Purchase Order
- **Client**: Select from your client list
- **Template**: Choose which template design to use
- **Document Date**: Date of issuance
- **Due Date**: Payment due date (optional)

**Line Items:**
- Add products/services from your catalog
- Or manually enter line items
- Quantities, prices, and taxes are calculated automatically

**Additional Information:**
- **Notes**: Customer-facing notes (e.g., "Thank you for your business!")
- **Terms & Conditions**: Payment terms, policies, etc.

### 3. Preview Tab - See Your Document

Click the **Preview** tab to see a live rendered version of your document.

**What You'll See:**
- Exact layout as it will appear when printed
- Your selected template's styling and configuration
- Real data from the document you're creating
- Company information from your settings
- Client details from the selected client
- All line items with calculated totals
- Notes and terms as entered

**Preview Features:**
- ✅ Real-time updates - changes in the Edit tab reflect immediately
- ✅ Uses your template configuration (component visibility, styling, labels)
- ✅ Shows actual data, not placeholders
- ✅ Accurate representation of print/PDF output

### 4. Requirements for Preview

**Minimum Requirements:**
- ✓ Template selected
- ✓ Client selected

**Optional (but recommended for full preview):**
- Company information configured in Settings
- At least one line item added
- Notes or terms filled in

### 5. Empty State Handling

**No Template Selected:**
- You'll see a message prompting you to select a template
- Click "Go to Edit Tab" to choose one

**No Client Selected:**
- You'll see a message prompting you to select a client
- Click "Go to Edit Tab" to choose one

**No Line Items:**
- Preview will show "No line items added yet" in the table
- Totals will show $0.00

## Preview Display

### What Gets Rendered

The preview uses your template configuration to determine:

1. **Which components to show** (based on your template layout)
2. **What fields are visible** (based on component configuration)
3. **How elements are styled** (colors, alignment, spacing)
4. **Custom labels** (if you've customized field names)
5. **Formatting** (date formats, currency symbols, decimal places)

### Data Sources

- **Company Info**: From your Settings
- **Client Info**: From the selected client record
- **Document Details**: From the form fields in Edit tab
- **Line Items**: From the line items table
- **Totals**: Automatically calculated from line items
- **Notes**: From the notes field
- **Terms**: From the terms & conditions field

## Common Use Cases

### 1. Checking Layout Before Sending

**Scenario:** You want to ensure everything looks professional before sending to a client.

**Steps:**
1. Fill out all document details
2. Add all line items
3. Switch to Preview tab
4. Review the layout, spacing, and alignment
5. If changes needed, go back to Edit tab
6. Preview again to verify
7. Save & Send when satisfied

### 2. Comparing Templates

**Scenario:** You want to see which template looks better for this document.

**Steps:**
1. Fill out document details with one template selected
2. Check Preview tab
3. Go back to Edit tab
4. Change to a different template
5. Check Preview tab again
6. Compare and choose your preferred template

### 3. Testing Template Configuration

**Scenario:** You've customized a template and want to see it with real data.

**Steps:**
1. Go to Templates and configure your template
2. Create a new document
3. Select your custom template
4. Add sample data
5. Switch to Preview to see your configuration in action

### 4. Client-Specific Formatting

**Scenario:** Different clients prefer different formats.

**Steps:**
1. Create client-specific templates with different styling
2. When creating an invoice, select the appropriate template
3. Preview to ensure it matches client preferences
4. Save the template ID with the document for consistency

## Tips for Best Results

### Template Selection
- Choose templates that match your document type (Invoice, Quote, PO)
- Use consistent templates for the same client for brand recognition
- Create template variations for different use cases

### Data Completeness
- Fill in company information in Settings for best results
- Complete all client details for accurate preview
- Add all line items before reviewing preview
- Include notes and terms for a complete view

### Styling Considerations
- Preview shows exact colors, so ensure they print well
- Check text contrast (dark text on light backgrounds works best)
- Verify borders and spacing look good at actual size
- Test with different amounts of line items (1 item vs 20 items)

### Browser Compatibility
- Preview renders best in modern browsers
- For exact print preview, use your browser's print preview feature
- Generated PDFs will match the preview closely

## Keyboard Shortcuts

- **Ctrl/Cmd + P**: Print preview (browser native)
- **Tab**: Switch between Edit and Preview tabs (when focused on tabs)
- **Esc**: Close any open dialogs

## Troubleshooting

### Preview Shows "No Template Selected"
**Solution:** Go to Edit tab and select a template from the dropdown

### Preview Shows Placeholder Data
**Solution:** This shouldn't happen - if you see placeholders, the data fields may be empty. Fill them in the Edit tab.

### Preview Doesn't Match My Template
**Solution:** 
1. Ensure you saved your template after configuring it
2. Refresh the page to reload templates
3. Reselect the template in the Edit tab

### Missing Company Information
**Solution:** 
1. Go to Settings (or create a Settings page)
2. Fill in your company details
3. Return to document creator and preview again

### Line Items Not Showing
**Solution:** Add at least one line item in the Edit tab

### Preview Looks Different from Final PDF
**Solution:** 
- Minor differences may occur due to PDF rendering
- Preview is optimized for accuracy but some fonts/spacing may vary slightly
- Use print preview in your browser for most accurate representation

## Advanced Features

### Dynamic Content
- Preview updates as you type in Edit tab
- Template changes reflect immediately
- Client selection updates all client-related fields

### Template Inheritance
- Documents remember their template selection
- Editing a saved document shows the original template
- Changing template affects preview instantly

### Responsive Design
- Preview scales to fit your screen
- Actual print size maintained for accuracy
- Zoom browser window to see details

## Next Steps

After reviewing your preview:

1. **Satisfied?** → Click "Save & Send" to finalize
2. **Need changes?** → Return to Edit tab and adjust
3. **Different template?** → Change template and review again
4. **Save for later?** → Click "Save as Draft"

---

**Pro Tip:** Always preview your document before sending to clients. It takes just a few seconds and ensures a professional appearance!
