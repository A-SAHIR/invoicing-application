# Template Gallery Guide

## Overview
The Template Gallery provides a visual, Kanban-style interface for managing all your invoice templates. Each template is displayed as a card with a live preview thumbnail, making it easy to browse, select, and organize your templates.

## Features

### 1. **Visual Template Cards**
Each template is displayed as a card containing:
- **Live Preview Thumbnail:** A scaled-down preview of the actual template with sample data
- **Template Name:** The name you've given to the template
- **Default Badge:** Yellow star badge indicating if it's the default template
- **Document Type Badge:** Shows the associated document type (invoice, quote, etc.)
- **Row Count:** Displays the number of rows in the template
- **Last Updated Date:** Shows when the template was last modified

### 2. **Search & Filter**
- **Search Bar:** Quickly find templates by name
- **Template Counter:** Shows the number of visible templates
- **Real-time Filtering:** Results update as you type

### 3. **Template Actions**

#### Primary Actions:
- **Edit:** Opens the template in the Template Builder for customization
- **Duplicate:** Creates a copy of the template with " (Copy)" appended to the name
- **Set as Default:** Makes the template the default for new documents (star icon)
- **Delete:** Removes the template permanently (with confirmation dialog)

#### Preview:
- **Quick Preview:** Hover over a template card and click "Preview"
- **Full-Screen Preview:** Opens a full A4-sized preview with sample data
- **Edit from Preview:** Click "Edit Template" in the preview dialog to start editing

### 4. **Create New Template**
- **Primary Button:** Large "Create New Template" button in the header
- **Empty State:** When no templates exist, a prominent call-to-action appears

## User Interface

### Layout
The gallery uses a responsive grid layout:
- **Mobile (< 768px):** 1 column
- **Tablet (768px - 1024px):** 2 columns
- **Desktop (1024px - 1280px):** 3 columns
- **Large Desktop (> 1280px):** 4 columns

### Visual Hierarchy
- **Hover Effects:** Cards lift and show enhanced borders on hover
- **Smooth Transitions:** All interactions have smooth animations
- **Preview Overlay:** Darkens on hover with a "Preview" button
- **Badge System:** Color-coded badges for status and type

## Template Management Workflow

### Creating a New Template
1. Click "Create New Template" in the header
2. Opens the Template Builder with a blank template
3. Design your template using drag-and-drop components
4. Click "Save Template" when finished
5. Automatically returns to the gallery (after 1 second)

### Editing an Existing Template
1. Find your template in the gallery
2. Click "Edit" button on the template card
3. Opens the Template Builder with the template loaded
4. Make your changes
5. Click "Save Template" to update
6. Click "Back to Gallery" to return without saving

### Duplicating a Template
1. Click the "Copy" icon on any template card
2. A duplicate is created instantly with " (Copy)" added to the name
3. The new template appears in the gallery
4. Edit the duplicate to customize it

### Setting a Default Template
1. Click the "Star" icon on any template card
2. The template is marked as default (yellow star badge appears)
3. Previous default template is automatically unmarked
4. Default templates are used when creating new documents

### Deleting a Template
1. Click the "Trash" icon on the template card
2. A confirmation dialog appears
3. Confirm deletion to permanently remove the template
4. Template is removed from the gallery

## Preview System

### Thumbnail Preview
- **Size:** Scaled to 25% of original size
- **Technology:** Uses DocumentRenderer to create an accurate preview
- **Sample Data:** Shows realistic invoice data
- **Interactive:** Click anywhere on the thumbnail to open full preview

### Full Preview
- **A4 Size:** Displays at actual print size (210mm × 297mm)
- **Scrollable:** Vertical scrolling for full document
- **Actions Available:**
  - Edit Template (opens builder)
  - Close Preview
- **Responsive:** Scales to 95% viewport width on smaller screens

## Sample Data Used in Previews

### Document Information
- **Type:** Invoice
- **Number:** INV-00001
- **Date:** Current date
- **Due Date:** 30 days from current date
- **Payment Terms:** Net 30

### Line Items
1. Web Design Services - 10 × $100 = $1,200
2. Development Hours - 20 × $150 = $3,600

### Client Information
- **Company:** Sample Client Co.
- **Contact:** John Doe
- **Email:** john@example.com
- **Phone:** +1 234 567 8900
- **Address:** 123 Main St, New York, NY 10001, USA

### Totals
- **Subtotal:** $4,000
- **Tax (20%):** $800
- **Total:** $4,800

## Navigation

### From Dashboard
1. Click "Templates" in the sidebar navigation
2. Opens the Template Gallery

### To Template Builder
1. Click "Create New Template" or "Edit" on any template
2. Opens the Template Builder
3. Use "Back to Gallery" button to return

### Breadcrumb Navigation
- Template Gallery > Template Builder
- Always shows "Back to Gallery" button in builder when accessed from gallery

## Empty States

### No Templates
When you have no templates:
- **Icon:** Large layout icon in indigo
- **Heading:** "No templates yet"
- **Description:** "Create your first template to get started"
- **Action:** "Create Template" button

### No Search Results
When search returns no results:
- **Heading:** "No templates found"
- **Description:** "Try adjusting your search query"
- **No Action:** Search bar remains for refinement

## Best Practices

### Template Organization
1. **Naming Convention:** Use descriptive names (e.g., "Classic Invoice - Blue", "Modern Quote")
2. **Document Types:** Assign document types to templates for easier filtering
3. **Default Template:** Set your most-used template as default
4. **Regular Updates:** Keep templates up-to-date with your branding

### Template Design
1. **Preview Before Saving:** Always preview templates before saving
2. **Test with Real Data:** After creating, test with actual client/product data
3. **Consistency:** Maintain consistent styling across templates
4. **Simplicity:** Start simple, add complexity as needed

### Performance Tips
1. **Limit Template Count:** Archive unused templates
2. **Optimize Components:** Use fewer components for faster rendering
3. **Search Frequently:** Use search instead of scrolling through many templates

## Keyboard Shortcuts

Currently, the Template Gallery is optimized for mouse/touch interaction. Keyboard shortcuts are planned for a future update.

## Technical Details

### Data Storage
- Templates stored in Supabase database via key-value store
- Each template includes full section/component configuration
- Metadata includes creation/update timestamps

### Preview Rendering
- Uses DocumentRenderer component for consistency
- Scales preview to 25% using CSS transform
- Maintains aspect ratio and quality

### State Management
- React hooks for local state
- API calls for server synchronization
- Optimistic updates for better UX

## Troubleshooting

### Template Preview Not Showing
- Check if DocumentRenderer is working
- Verify template has valid sections
- Check browser console for errors

### Can't Delete Template
- Ensure you're not deleting the last template
- Check if template is currently in use
- Verify you have proper permissions

### Duplicate Creates Wrong Template
- Refresh the gallery to ensure latest data
- Check if original template is valid
- Verify API connection

## Future Enhancements

Planned features for future releases:
1. **Template Categories:** Organize templates into folders/categories
2. **Template Sharing:** Share templates with team members
3. **Template Marketplace:** Browse and import community templates
4. **Version History:** Track changes to templates over time
5. **Bulk Actions:** Select and act on multiple templates at once
6. **Template Analytics:** See which templates are most used
7. **Export/Import:** Download templates as JSON for backup

## Related Documentation
- [Template Builder Guide](./TEMPLATE_PREVIEW_GUIDE.md)
- [Drag & Drop Guide](./DRAG_AND_DROP_GUIDE.md)
- [Component Configuration Guide](./COMPONENT_CONFIGURATION_GUIDE.md)
