# Template Preview Guide

## Overview

The Template Builder now includes a fully functional preview feature that shows exactly how your template will render with real data.

## Using the Preview Feature

### 1. Access the Preview

**Location:** Template Builder page

**Steps:**
1. Navigate to **Templates** in the sidebar
2. Create a new template or load an existing one
3. Click the **"Preview"** button in the top-right corner

### 2. What You'll See

The preview dialog displays:
- **Full Template Layout**: All sections (Header, Body, Footer)
- **Sample Data**: Realistic invoice data to demonstrate your template
- **Applied Configurations**: All component customizations you've made
- **Styled Components**: Colors, alignment, spacing, borders as configured

### 3. Preview Contents

The preview uses sample data including:

**Company Information:**
- Company Name: "Your Company Name"
- Address: 123 Business Street, New York, NY
- Contact: Phone, Email, Website
- Tax ID and Registration Number

**Client Information:**
- Company: "Acme Corporation"
- Contact Person: John Smith
- Address: 456 Client Avenue, Los Angeles, CA
- Phone and Email

**Document Details:**
- Invoice Number: INV-00001
- Current Date
- Due Date: 30 days from now
- Payment Terms: Net 30

**Line Items (3 sample items):**
1. Web Design Services - 10 hrs × $150.00 = $1,500.00
2. Logo Design - 1 pc × $500.00 = $500.00
3. Consulting Services - 5 hrs × $200.00 = $1,000.00

**Totals:**
- Subtotal: $3,000.00
- Tax (10%): $300.00
- Total: $3,300.00

**Notes and Terms:**
- Default thank you message
- Sample terms and conditions

## How the Preview Works

### Component Rendering

Each component in your template is rendered according to its configuration:

**Visibility Settings:**
- Only fields marked as visible are shown
- Hidden fields are completely excluded
- Unconfigured components show all fields by default

**Styling:**
- Custom colors are applied
- Text alignment (left, center, right)
- Padding and margins
- Borders and backgrounds
- Custom fonts (if specified)

**Content:**
- Custom labels (if configured)
- Currency symbols
- Date formats
- Decimal places for amounts

### Real-time Updates

The preview reflects:
- ✅ All components you've added
- ✅ Component order and layout
- ✅ Row and column arrangements
- ✅ Custom configurations
- ✅ Global template styles

**Note:** The preview updates when you:
1. Save your template changes
2. Reopen the preview dialog
3. The dialog always shows the current state of your template

## Use Cases

### 1. Design Validation

**Before Customizing:**
- Open preview to see default layout
- Identify what needs customization

**After Each Change:**
- Make configuration changes
- Click Preview to see results
- Iterate until satisfied

### 2. Client Approval

**Show Template to Client:**
1. Configure template to client specifications
2. Open preview
3. Take screenshot or share screen
4. Get approval before using in production

### 3. Template Comparison

**Compare Different Designs:**
1. Create/configure first template
2. Preview and note appearance
3. Create alternative template
4. Preview to compare
5. Choose the best option

### 4. Testing Component Configuration

**After Configuring Components:**
- Configure a component (e.g., hide certain fields)
- Save the configuration
- Open template preview
- Verify the component appears as expected
- Adjust if needed

## Preview Tips

### Best Practices

**1. Regular Previewing**
- Preview after adding components
- Preview after configuring components
- Preview before saving final template

**2. Check All Sections**
- Scroll through entire preview
- Verify header, body, and footer
- Check spacing between sections

**3. Verify Configurations**
- Confirm visibility settings work
- Check custom labels appear correctly
- Verify color choices look good
- Ensure alignment is correct

**4. Print Considerations**
- Colors that look good on screen print well
- Sufficient contrast for text readability
- Not too many colors (keep it professional)
- Adequate spacing for clarity

### Common Checks

**✓ Company Info:**
- Logo placement (if using)
- All visible fields appear
- Custom labels display correctly
- Contact information is complete

**✓ Client Info:**
- "Bill To" label (or custom label)
- Client name and address format
- Fields you want are visible

**✓ Document Details:**
- Invoice/Quote/PO number format
- Date format (MM/DD/YYYY, etc.)
- All relevant fields shown

**✓ Line Items Table:**
- Column headers are correct
- All desired columns visible
- Table styling (borders, alternating rows)
- Amounts align properly

**✓ Totals Section:**
- Subtotal, tax, total visible
- Currency symbol correct
- Decimal places right
- Alignment (typically right-aligned)

**✓ Notes/Terms:**
- Text is readable
- Appropriate placement
- Not too much text

## Troubleshooting

### Preview Shows Empty Sections

**Cause:** Section has no components
**Solution:** Add components to the section using the component library

### Component Doesn't Appear

**Cause 1:** Component not saved
**Solution:** Make sure to click "Save Template"

**Cause 2:** All fields are hidden
**Solution:** Configure component to show at least one field

### Styling Doesn't Match Configuration

**Cause:** Configuration not saved
**Solution:** 
1. Reconfigure the component
2. Click "Save Configuration"
3. Click "Save Template"
4. Reopen preview

### Preview Shows Placeholder Instead of Sample Data

**Cause:** This is expected behavior for certain fields
**Solution:** The preview uses realistic sample data; placeholders indicate optional fields

### Colors Look Different

**Cause:** Screen color vs print color differences
**Solution:** 
- Use your browser's print preview to see print colors
- Stick to standard colors for best results
- Test print a sample document

## Advanced Features

### Custom Sample Data

Currently, the preview uses predefined sample data. The data is designed to:
- Show all component types effectively
- Demonstrate typical invoice scenarios
- Include enough line items to show table layout
- Display realistic amounts and calculations

### Browser Print Preview

For the most accurate preview:
1. Open template preview
2. Press **Ctrl/Cmd + P** (browser print dialog)
3. See exactly how it will print
4. Cancel to return to editing

### Screenshot for Documentation

To save preview for reference:
1. Open preview dialog
2. Take screenshot (OS-specific shortcut)
3. Save for client communication or documentation

## Keyboard Shortcuts

- **Esc**: Close preview dialog
- **Ctrl/Cmd + P**: Browser print preview (when preview is open)

## Next Steps

After previewing your template:

1. **Satisfied?** → Click "Save Template" to keep changes
2. **Need adjustments?** → Close preview, make changes, preview again
3. **Ready to use?** → Go to Documents → Create New Document
4. **Want variations?** → Duplicate template and modify

---

**Pro Tip:** Always preview your template before using it in production. The preview saves time by catching layout issues early!

## Integration with Document Creator

When you use your template in the Document Creator:
- The same rendering engine is used
- Real client and product data replaces sample data
- All configurations are applied identically
- What you see in template preview is what you get in documents

This ensures consistency between design and production!
