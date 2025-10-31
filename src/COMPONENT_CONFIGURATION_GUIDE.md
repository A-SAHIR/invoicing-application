# Component Configuration Guide

## Overview

The Template Builder now includes a powerful component configuration system that allows you to customize exactly how each component will be rendered when printing or generating PDFs.

## How to Configure Components

### 1. Access Configuration

1. Navigate to **Templates** in the sidebar
2. Select a section (Header, Body, or Footer)
3. Click the **gear icon (⚙️)** on any component to open the configurator

### 2. Configuration Options

The configurator has three tabs:

#### **Content Tab**
Configure what information is displayed and how it's labeled.

**Company Info Component:**
- Toggle visibility for: Logo, Name, Address, Phone, Email, Website, Tax ID, Registration Number
- Customize labels (e.g., change "Company Name" to "Business Name")
- Enable/disable logo border

**Client Info Component:**
- Toggle visibility for: Company Name, Contact Person, Address, Phone, Email, Tax ID
- Customize section title (e.g., "Bill To", "Client", "Customer")
- Show/hide title

**Document Details Component:**
- Toggle visibility for: Document Number, Date, Due Date, Payment Terms, Reference Number, PO Number
- Customize labels for each field
- Select date format (MM/DD/YYYY, DD/MM/YYYY, etc.)

**Line Items Table:**
- Toggle columns: Description, Quantity, Unit Price, Tax Rate, Discount, Total
- Customize column headers
- Enable/disable alternating row colors
- Show/hide table borders

**Totals Component:**
- Toggle visibility for: Subtotal, Discount, Tax, Shipping, Total, Amount Paid, Balance Due
- Customize labels for each line
- Set currency symbol ($, €, £, etc.)
- Choose number of decimal places (0, 2, or 3)

**Notes Component:**
- Set section title
- Show/hide title
- Set default content

**Text Block Component:**
- Enter custom text content
- Choose text size (XS, SM, Base, LG, XL, 2XL)

**Divider Component:**
- Line style (Solid, Dashed, Dotted)
- Line thickness (Thin, Medium, Thick)
- Spacing around divider

#### **Style Tab**
Control the visual appearance of the component.

- **Text Alignment:** Left, Center, Right
- **Text Color:** Choose any color with color picker
- **Background Color:** Choose color or set to transparent
- **Padding:** Space inside the component (in pixels)
- **Margin:** Space outside the component (in pixels)
- **Border:** Custom border styling (e.g., "1px solid #e5e7eb")

#### **Preview Tab**
See a live preview of how your component will look with sample data.

### 3. Visual Indicators

- **Configured Badge:** Components that have been customized show a blue "Configured" badge
- **Highlighted Border:** Configured components have a light blue border and background
- **Settings Icon:** Hover over any component to see configuration options

### 4. Saving Configuration

1. Make your changes in the Content and Style tabs
2. Check the Preview tab to see how it looks
3. Click **"Save Configuration"** to apply changes
4. Click **"Save Template"** at the top to save the entire template

## Configuration Examples

### Example 1: Customizing Invoice Header

**Goal:** Create a centered company header with custom colors

1. Click the gear icon on the "Company Info" component
2. **Content Tab:**
   - Enable: Logo, Name, Address, Email
   - Disable: Phone, Website, Tax ID
3. **Style Tab:**
   - Text Alignment: Center
   - Background Color: #f3f4f6 (light gray)
   - Padding: 20
4. **Preview** and **Save**

### Example 2: Minimal Line Items Table

**Goal:** Show only essential columns

1. Click the gear icon on the "Line Items" component
2. **Content Tab:**
   - Enable: Description, Quantity, Total
   - Disable: Unit Price, Tax Rate, Discount
   - Turn ON alternating rows
   - Turn ON borders
3. **Style Tab:**
   - Background Color: white
   - Border: 1px solid #e5e7eb
4. **Save**

### Example 3: Professional Totals Section

**Goal:** Right-aligned totals with Euro currency

1. Click the gear icon on the "Totals" component
2. **Content Tab:**
   - Enable: Subtotal, Tax, Total
   - Disable: Discount, Shipping, Amount Paid, Balance Due
   - Currency Symbol: €
   - Decimals: 2
   - Customize labels:
     - Total Label: "Total Amount"
3. **Style Tab:**
   - Text Alignment: Right
   - Padding: 12
   - Border: 2px solid #6366f1 (for emphasis)
4. **Save**

### Example 4: Custom Thank You Note

**Goal:** Add a personalized message at the bottom

1. Add a "Text Block" component to the footer
2. Click the gear icon to configure
3. **Content Tab:**
   - Content: "Thank you for choosing our services! We appreciate your business and look forward to working with you again."
   - Text Size: Base
4. **Style Tab:**
   - Text Alignment: Center
   - Color: #6366f1 (indigo)
   - Background Color: #eff6ff (light blue)
   - Padding: 16
   - Border: 1px solid #6366f1
5. **Save**

## Best Practices

### 1. Consistency
- Use consistent colors and spacing across all components
- Keep text alignment consistent within sections
- Use the same currency symbol throughout

### 2. Readability
- Don't use too many colors
- Ensure sufficient contrast between text and background
- Use appropriate text sizes
- Leave adequate padding and margins

### 3. Professional Appearance
- Hide fields that aren't necessary for your business
- Customize labels to match your terminology
- Use borders sparingly
- Align totals to the right for clarity

### 4. Testing
- Always check the Preview tab before saving
- Test your template with actual invoice data
- Print or generate a PDF to see the final result

## Keyboard Shortcuts

- **Tab:** Move between fields in the configurator
- **Esc:** Close the configurator dialog
- **Enter:** Save configuration (when focused on a button)

## Troubleshooting

**Issue:** Changes aren't appearing
- **Solution:** Make sure to click "Save Configuration" in the dialog, then "Save Template" at the top

**Issue:** Component looks different than preview
- **Solution:** Browser rendering may differ slightly; generate a PDF to see the final result

**Issue:** Can't see the settings icon
- **Solution:** Hover over the component - the settings icon appears on hover

**Issue:** Lost my configuration
- **Solution:** Configuration is saved per component; if you delete and re-add a component, you'll need to reconfigure it

## Advanced Tips

### Creating Reusable Templates

1. Configure all components perfectly
2. Save the template with a descriptive name
3. Duplicate the template for different document types
4. Make small adjustments for each type

### Multiple Column Layouts

- Use "Add Column" to create side-by-side layouts
- Configure each component independently
- Adjust column widths using the grid system
- Place Company Info on left, Document Details on right for classic layout

### Color Schemes

Save your brand colors and reuse them:
- Primary: Company headers, borders on totals
- Secondary: Section backgrounds
- Accent: Important information highlights
- Neutral: Body text, table backgrounds

## Component Types Reference

1. **Company Info** - Your business details
2. **Client Info** - Customer information
3. **Document Details** - Invoice number, dates, terms
4. **Line Items** - Products/services table
5. **Totals** - Subtotal, tax, grand total
6. **Notes** - Payment instructions, thank you message
7. **Text Block** - Custom text anywhere
8. **Divider** - Visual separator

---

**Need Help?** Refer to the main README.md for general application guidance.
