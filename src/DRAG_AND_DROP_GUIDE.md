# Drag and Drop Features - Template Builder

## Overview
The Template Builder now supports advanced drag-and-drop functionality, allowing you to easily customize your invoice templates by moving components and columns around.

## Features

### 1. **Drag Components Within a Column**
- **How to use:** Click and drag the grip icon (⋮⋮) on any component
- **What it does:** Reorders components within the same column
- **Visual feedback:** Component becomes semi-transparent while dragging

### 2. **Drag Components Between Columns**
- **How to use:** Click and drag a component from one column and drop it into another column
- **What it does:** Moves the component to a different column
- **Visual feedback:** 
  - Target column highlights with a blue background when hovering
  - "Drop components here" text appears in empty columns
  - "Release to drop here" appears when hovering over an empty column

### 3. **Drag Entire Columns**
- **How to use:** Click and drag the "Drag Column" handle at the top of each column
- **What it does:** Reorders columns within the same row
- **Visual feedback:** Column border becomes highlighted while dragging

## Component Types Available
- **Company Info:** Display your business information
- **Client Info:** Show client details
- **Document Details:** Invoice number, dates, etc.
- **Line Items Table:** Product/service listing
- **Totals:** Subtotal, tax, and total amounts
- **Notes:** Custom notes for the client
- **Text Block:** Free-form text content
- **Divider:** Visual separator line

## Tips for Best Results

1. **Empty Columns:** You can drag components into empty columns - they'll show a helpful drop zone
2. **Column Ordering:** Reorder columns to change the layout (e.g., swap company info with client info)
3. **Component Configuration:** After placing components, click the settings icon to customize their appearance and visible fields
4. **Preview:** Always preview your template to see how it will look in the final document
5. **Save Often:** Save your template regularly to avoid losing changes

## Technical Details

### Drag Handles
- **Component Grip (⋮⋮):** Small icon on the left side of each component
- **Column Grip:** Gray bar at the top of each column with text "Drag Column"

### Visual Indicators
- **Dragging:** Semi-transparent appearance
- **Valid Drop Zone:** Blue highlight with border
- **Empty Column:** Dashed border with helper text
- **Configured Component:** Purple/indigo background with "Configured" badge

### Collision Detection
The system uses smart collision detection to ensure components and columns drop exactly where you expect them to.

## Troubleshooting

**Component won't move between columns:**
- Make sure you're dragging the component grip icon, not clicking on other parts
- Ensure you're dropping it in a valid drop zone (highlighted in blue)

**Column won't reorder:**
- Make sure you're using the "Drag Column" handle at the top
- You can only reorder columns within the same row

**Lost my changes:**
- Always click "Save Template" after making changes
- The system doesn't auto-save to give you control over your edits

## Keyboard Accessibility
Currently, drag-and-drop is optimized for mouse and touch input. Keyboard support for accessibility is planned for a future update.
