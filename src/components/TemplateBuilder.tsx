import React, { useState, useEffect } from 'react';
import { DndContext, DragEndEvent, DragOverEvent, DragOverlay, closestCenter, closestCorners, pointerWithin, rectIntersection, MouseSensor, TouchSensor, useSensor, useSensors, DragStartEvent, useDroppable } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy, horizontalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { getTemplates, createTemplate, updateTemplate } from '../utils/api';
import type { Template, TemplateSection, ComponentType, ComponentConfig, TemplateRow, TemplateColumn } from '../types';
import { Plus, Save, Eye, Layout, Type, Image as ImageIcon, DollarSign, FileText, MinusCircle, GripVertical, Trash2, Settings, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { ComponentConfigurator } from './ComponentConfigurator';
import { DocumentRenderer } from './DocumentRenderer';

const COMPONENT_TYPES: { type: ComponentType; label: string; icon: React.ReactNode }[] = [
  { type: 'company-info', label: 'Company Info', icon: <Layout className="w-4 h-4" /> },
  { type: 'client-info', label: 'Client Info', icon: <FileText className="w-4 h-4" /> },
  { type: 'document-details', label: 'Document Details', icon: <FileText className="w-4 h-4" /> },
  { type: 'line-items', label: 'Line Items Table', icon: <FileText className="w-4 h-4" /> },
  { type: 'totals', label: 'Totals', icon: <DollarSign className="w-4 h-4" /> },
  { type: 'notes', label: 'Notes', icon: <Type className="w-4 h-4" /> },
  { type: 'text', label: 'Text Block', icon: <Type className="w-4 h-4" /> },
  { type: 'divider', label: 'Divider', icon: <MinusCircle className="w-4 h-4" /> },
];

interface SortableComponentProps {
  component: ComponentConfig;
  onRemove: () => void;
  onConfigure: () => void;
}

const SortableComponent = React.memo(function SortableComponent({ component, onRemove, onConfigure }: SortableComponentProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: component.id,
    data: {
      type: 'component',
      component,
    }
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: transition || undefined,
    willChange: 'transform',
    ...(isDragging && {
      opacity: 0.5,
      zIndex: 1000,
    }),
  };

  const getComponentLabel = (type: ComponentType) => {
    return COMPONENT_TYPES.find(c => c.type === type)?.label || type;
  };

  // Check if component has custom configuration
  const hasCustomConfig = component.properties && Object.keys(component.properties).length > 0;
  const hasCustomStyle = component.style && Object.keys(component.style).length > 0;
  const isConfigured = hasCustomConfig || hasCustomStyle;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border rounded p-3 flex items-center justify-between group hover:border-indigo-500 transition-colors ${
        isConfigured ? 'border-indigo-300 bg-indigo-50' : ''
      } ${isDragging ? 'cursor-grabbing shadow-lg pointer-events-none' : ''}`}
    >
      <div className="flex items-center space-x-2">
        <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing touch-none">
          <GripVertical className="w-4 h-4 text-gray-400" />
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm">{getComponentLabel(component.type)}</span>
          {isConfigured && (
            <span className="bg-indigo-500 text-white text-xs px-1.5 py-0.5 rounded">
              Configured
            </span>
          )}
        </div>
      </div>
      <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="sm"
          onClick={onConfigure}
        >
          <Settings className="w-4 h-4 text-indigo-600" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRemove}
        >
          <Trash2 className="w-4 h-4 text-red-500" />
        </Button>
      </div>
    </div>
  );
});

interface SortableColumnProps {
  column: TemplateColumn;
  section: TemplateSection;
  rowId: string;
  components: ComponentConfig[];
  onAddComponent: (columnId: string, componentType: ComponentType) => void;
  onRemoveComponent: (columnId: string, componentId: string) => void;
  onConfigureComponent: (columnId: string, component: ComponentConfig) => void;
  onRemoveColumn: (columnId: string) => void;
}

interface DroppableComponentAreaProps {
  columnId: string;
  children: React.ReactNode;
  isEmpty: boolean;
}

const DroppableComponentArea = React.memo(function DroppableComponentArea({ columnId, children, isEmpty }: DroppableComponentAreaProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `droppable-${columnId}`,
    data: {
      type: 'droppable-column',
      columnId,
    },
  });

  return (
    <div 
      ref={setNodeRef}
      style={{ willChange: isOver ? 'background-color, border-color' : 'auto' }}
      className={`space-y-2 min-h-[50px] rounded transition-colors duration-150 ${
        isOver ? 'bg-indigo-100 border-2 border-indigo-400 border-dashed p-2' : ''
      } ${isEmpty ? 'border-2 border-dashed border-gray-200 p-2' : ''}`}
    >
      {isEmpty && (
        <div className={`text-center text-xs py-4 transition-colors ${
          isOver ? 'text-indigo-600 font-medium' : 'text-gray-400'
        }`}>
          {isOver ? 'Release to drop here' : 'Drop components here'}
        </div>
      )}
      {children}
    </div>
  );
});

const SortableColumn = React.memo(function SortableColumn({ 
  column, 
  section, 
  rowId, 
  components, 
  onAddComponent, 
  onRemoveComponent, 
  onConfigureComponent,
  onRemoveColumn
}: SortableColumnProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: column.id,
    data: {
      type: 'column',
      column,
      section,
      rowId,
    }
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: transition || undefined,
    willChange: 'transform',
    ...(isDragging && {
      opacity: 0.5,
      zIndex: 1000,
    }),
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      className={`border-2 border-dashed rounded p-3 min-h-[100px] bg-white transition-colors duration-150 group/column ${
        isDragging ? 'border-indigo-400 shadow-lg cursor-grabbing pointer-events-none' : 'border-gray-300'
      }`}
    >
      <div className="space-y-2">
        {/* Column drag handle */}
        <div className="flex items-center justify-between gap-2">
          <div 
            {...attributes} 
            {...listeners} 
            className="flex-1 flex items-center justify-center p-2 bg-gray-100 rounded cursor-grab active:cursor-grabbing hover:bg-gray-200 transition-colors touch-none"
          >
            <GripVertical className="w-4 h-4 text-gray-500" />
            <span className="text-xs text-gray-600 ml-1">Drag Column</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemoveColumn(column.id)}
            className="opacity-0 group-hover/column:opacity-100 transition-opacity h-8 w-8 p-0"
          >
            <Trash2 className="w-3 h-3 text-red-500" />
          </Button>
        </div>

        {/* Components list - droppable area */}
        <SortableContext
          id={column.id}
          items={components.map(c => c.id)}
          strategy={verticalListSortingStrategy}
        >
          <DroppableComponentArea columnId={column.id} isEmpty={components.length === 0}>
            {components.map((component) => (
              <SortableComponent
                key={component.id}
                component={component}
                onRemove={() => onRemoveComponent(column.id, component.id)}
                onConfigure={() => onConfigureComponent(column.id, component)}
              />
            ))}
          </DroppableComponentArea>
        </SortableContext>

        {/* Add component dropdown */}
        <Select
          onValueChange={(value: ComponentType) => onAddComponent(column.id, value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Add component..." />
          </SelectTrigger>
          <SelectContent>
            {COMPONENT_TYPES.map((comp) => (
              <SelectItem key={comp.type} value={comp.type}>
                {comp.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
});

interface TemplateBuilderProps {
  templateId?: string;
  onBack?: () => void;
}

export function TemplateBuilder({ templateId, onBack }: TemplateBuilderProps) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [currentTemplate, setCurrentTemplate] = useState<Template | null>(null);
  const [activeSection, setActiveSection] = useState<TemplateSection>('header');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState<{
    component: ComponentConfig;
    section: TemplateSection;
    rowId: string;
    columnId: string;
  } | null>(null);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 2, // Reduced from 8 for faster response
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 100, // Reduced from 200 for faster touch response
        tolerance: 3, // Reduced from 6 for better precision
      },
    })
  );

  useEffect(() => {
    loadTemplates();
  }, [templateId]);

  const loadTemplates = async () => {
    try {
      const { templates: data } = await getTemplates();
      setTemplates(data);
      
      // If templateId is provided, load that specific template
      if (templateId) {
        const template = data.find(t => t.id === templateId);
        if (template) {
          setCurrentTemplate(template);
          setTemplateName(template.name);
        } else {
          toast.error('Template not found');
          createDefaultTemplate();
        }
      } else {
        // Create a new blank template when no templateId is provided
        createDefaultTemplate();
      }
    } catch (error: any) {
      toast.error('Failed to load templates');
      console.error(error);
    }
  };

  const createDefaultTemplate = () => {
    const defaultTemplate: Partial<Template> = {
      name: 'New Template',
      sections: {
        header: [
          {
            id: crypto.randomUUID(),
            columns: [
              {
                id: crypto.randomUUID(),
                width: 50,
                components: [
                  {
                    id: crypto.randomUUID(),
                    type: 'company-info',
                    properties: {},
                    visibleFields: {
                      logo: true,
                      name: true,
                      address: true,
                      phone: true,
                      email: true,
                    },
                  },
                ],
              },
              {
                id: crypto.randomUUID(),
                width: 50,
                components: [
                  {
                    id: crypto.randomUUID(),
                    type: 'document-details',
                    properties: {},
                    visibleFields: {
                      documentNumber: true,
                      documentDate: true,
                      dueDate: true,
                    },
                  },
                ],
              },
            ],
          },
        ],
        body: [
          {
            id: crypto.randomUUID(),
            columns: [
              {
                id: crypto.randomUUID(),
                width: 100,
                components: [
                  {
                    id: crypto.randomUUID(),
                    type: 'client-info',
                    properties: {},
                    visibleFields: {
                      name: true,
                      address: true,
                      email: true,
                    },
                  },
                ],
              },
            ],
          },
          {
            id: crypto.randomUUID(),
            columns: [
              {
                id: crypto.randomUUID(),
                width: 100,
                components: [
                  {
                    id: crypto.randomUUID(),
                    type: 'line-items',
                    properties: {},
                  },
                ],
              },
            ],
          },
          {
            id: crypto.randomUUID(),
            columns: [
              {
                id: crypto.randomUUID(),
                width: 100,
                components: [
                  {
                    id: crypto.randomUUID(),
                    type: 'totals',
                    properties: {},
                  },
                ],
              },
            ],
          },
        ],
        footer: [
          {
            id: crypto.randomUUID(),
            columns: [
              {
                id: crypto.randomUUID(),
                width: 100,
                components: [
                  {
                    id: crypto.randomUUID(),
                    type: 'notes',
                    properties: {},
                  },
                ],
              },
            ],
          },
        ],
      },
    };

    setCurrentTemplate(defaultTemplate as Template);
    setTemplateName('New Template');
  };

  const addRow = (section: TemplateSection) => {
    if (!currentTemplate) return;

    const newRow: TemplateRow = {
      id: crypto.randomUUID(),
      columns: [
        {
          id: crypto.randomUUID(),
          width: 100,
          components: [],
        },
      ],
    };

    setCurrentTemplate({
      ...currentTemplate,
      sections: {
        ...currentTemplate.sections,
        [section]: [...currentTemplate.sections[section], newRow],
      },
    });
  };

  const addColumnToRow = (section: TemplateSection, rowId: string) => {
    if (!currentTemplate) return;

    const updatedRows = currentTemplate.sections[section].map(row => {
      if (row.id === rowId) {
        const currentColumnCount = row.columns.length;
        const newWidth = 100 / (currentColumnCount + 1);
        
        return {
          ...row,
          columns: [
            ...row.columns.map(col => ({ ...col, width: newWidth })),
            {
              id: crypto.randomUUID(),
              width: newWidth,
              components: [],
            },
          ],
        };
      }
      return row;
    });

    setCurrentTemplate({
      ...currentTemplate,
      sections: {
        ...currentTemplate.sections,
        [section]: updatedRows,
      },
    });
  };

  const removeColumn = (section: TemplateSection, rowId: string, columnId: string) => {
    if (!currentTemplate) return;

    const updatedRows = currentTemplate.sections[section].map(row => {
      if (row.id === rowId) {
        const remainingColumns = row.columns.filter(col => col.id !== columnId);
        
        // Can't remove the last column
        if (remainingColumns.length === 0) {
          toast.error('Cannot remove the last column');
          return row;
        }

        const newWidth = 100 / remainingColumns.length;
        
        return {
          ...row,
          columns: remainingColumns.map(col => ({ ...col, width: newWidth })),
        };
      }
      return row;
    });

    setCurrentTemplate({
      ...currentTemplate,
      sections: {
        ...currentTemplate.sections,
        [section]: updatedRows,
      },
    });

    toast.success('Column removed');
  };

  const addComponent = (section: TemplateSection, rowId: string, columnId: string, componentType: ComponentType) => {
    if (!currentTemplate) return;

    const newComponent: ComponentConfig = {
      id: crypto.randomUUID(),
      type: componentType,
      properties: {},
    };

    const updatedRows = currentTemplate.sections[section].map(row => {
      if (row.id === rowId) {
        return {
          ...row,
          columns: row.columns.map(col => {
            if (col.id === columnId) {
              return {
                ...col,
                components: [...col.components, newComponent],
              };
            }
            return col;
          }),
        };
      }
      return row;
    });

    setCurrentTemplate({
      ...currentTemplate,
      sections: {
        ...currentTemplate.sections,
        [section]: updatedRows,
      },
    });
  };

  const removeComponent = (section: TemplateSection, rowId: string, columnId: string, componentId: string) => {
    if (!currentTemplate) return;

    const updatedRows = currentTemplate.sections[section].map(row => {
      if (row.id === rowId) {
        return {
          ...row,
          columns: row.columns.map(col => {
            if (col.id === columnId) {
              return {
                ...col,
                components: col.components.filter(c => c.id !== componentId),
              };
            }
            return col;
          }),
        };
      }
      return row;
    });

    setCurrentTemplate({
      ...currentTemplate,
      sections: {
        ...currentTemplate.sections,
        [section]: updatedRows,
      },
    });
  };

  const removeRow = (section: TemplateSection, rowId: string) => {
    if (!currentTemplate) return;

    setCurrentTemplate({
      ...currentTemplate,
      sections: {
        ...currentTemplate.sections,
        [section]: currentTemplate.sections[section].filter(row => row.id !== rowId),
      },
    });
  };

  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<'component' | 'column' | null>(null);

  const handleDragStart = (event: DragStartEvent, section: TemplateSection, rowId: string) => {
    const { active } = event;
    setActiveId(active.id as string);
    const type = active.data.current?.type;
    setActiveType(type || null);
  };

  const handleDragEnd = (event: DragEndEvent, section: TemplateSection, rowId: string) => {
    const { active, over } = event;
    
    setActiveId(null);
    setActiveType(null);

    if (!over || active.id === over.id || !currentTemplate) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    // Handle column reordering
    if (activeData?.type === 'column' && overData?.type === 'column') {
      handleColumnReorder(section, rowId, active.id as string, over.id as string);
      return;
    }

    // Handle component movement (within column or across columns)
    if (activeData?.type === 'component') {
      handleComponentMove(section, rowId, active.id as string, over.id as string, overData);
      return;
    }
  };

  const handleColumnReorder = (section: TemplateSection, rowId: string, activeColumnId: string, overColumnId: string) => {
    if (!currentTemplate) return;

    const updatedRows = currentTemplate.sections[section].map(row => {
      if (row.id === rowId) {
        const oldIndex = row.columns.findIndex(col => col.id === activeColumnId);
        const newIndex = row.columns.findIndex(col => col.id === overColumnId);
        
        return {
          ...row,
          columns: arrayMove(row.columns, oldIndex, newIndex),
        };
      }
      return row;
    });

    setCurrentTemplate({
      ...currentTemplate,
      sections: {
        ...currentTemplate.sections,
        [section]: updatedRows,
      },
    });

    toast.success('Column reordered');
  };

  const handleComponentMove = (
    section: TemplateSection, 
    rowId: string, 
    activeComponentId: string, 
    overId: string,
    overData: any
  ) => {
    if (!currentTemplate) return;

    const row = currentTemplate.sections[section].find(r => r.id === rowId);
    if (!row) return;

    // Find source column and component
    let sourceColumnId: string | null = null;
    let sourceComponent: ComponentConfig | null = null;
    
    for (const col of row.columns) {
      const comp = col.components.find(c => c.id === activeComponentId);
      if (comp) {
        sourceColumnId = col.id;
        sourceComponent = comp;
        break;
      }
    }

    if (!sourceColumnId || !sourceComponent) return;

    // Determine target column
    let targetColumnId: string | null = null;
    
    if (overData?.type === 'component') {
      // Dropping over another component - find its column
      for (const col of row.columns) {
        if (col.components.find(c => c.id === overId)) {
          targetColumnId = col.id;
          break;
        }
      }
    } else if (overData?.type === 'column') {
      // Dropping over a column sortable
      targetColumnId = overId;
    } else if (overData?.type === 'droppable-column') {
      // Dropping over the droppable area inside a column
      targetColumnId = overData.columnId;
    } else {
      // Try to match column ID directly (SortableContext)
      const matchingColumn = row.columns.find(col => col.id === overId);
      if (matchingColumn) {
        targetColumnId = overId;
      }
    }

    if (!targetColumnId) return;

    // Same column - reorder
    if (sourceColumnId === targetColumnId) {
      const updatedRows = currentTemplate.sections[section].map(r => {
        if (r.id === rowId) {
          return {
            ...r,
            columns: r.columns.map(col => {
              if (col.id === sourceColumnId) {
                const oldIndex = col.components.findIndex(c => c.id === activeComponentId);
                const newIndex = col.components.findIndex(c => c.id === overId);
                
                if (oldIndex !== -1 && newIndex !== -1) {
                  return {
                    ...col,
                    components: arrayMove(col.components, oldIndex, newIndex),
                  };
                }
              }
              return col;
            }),
          };
        }
        return r;
      });

      setCurrentTemplate({
        ...currentTemplate,
        sections: {
          ...currentTemplate.sections,
          [section]: updatedRows,
        },
      });
    } else {
      // Different column - move component
      const updatedRows = currentTemplate.sections[section].map(r => {
        if (r.id === rowId) {
          return {
            ...r,
            columns: r.columns.map(col => {
              // Remove from source column
              if (col.id === sourceColumnId) {
                return {
                  ...col,
                  components: col.components.filter(c => c.id !== activeComponentId),
                };
              }
              // Add to target column
              if (col.id === targetColumnId) {
                // Find insertion index if dropping over a component
                let insertIndex = col.components.length;
                if (overData?.type === 'component') {
                  const overIndex = col.components.findIndex(c => c.id === overId);
                  if (overIndex !== -1) {
                    insertIndex = overIndex;
                  }
                }
                
                const newComponents = [...col.components];
                newComponents.splice(insertIndex, 0, sourceComponent);
                
                return {
                  ...col,
                  components: newComponents,
                };
              }
              return col;
            }),
          };
        }
        return r;
      });

      setCurrentTemplate({
        ...currentTemplate,
        sections: {
          ...currentTemplate.sections,
          [section]: updatedRows,
        },
      });

      toast.success('Component moved to different column');
    }
  };

  const handleConfigureComponent = (section: TemplateSection, rowId: string, columnId: string, component: ComponentConfig) => {
    setSelectedComponent({ component, section, rowId, columnId });
    setConfiguratorOpen(true);
  };

  const handleSaveComponentConfig = (updatedConfig: ComponentConfig) => {
    if (!currentTemplate || !selectedComponent) return;

    const { section, rowId, columnId } = selectedComponent;

    const updatedRows = currentTemplate.sections[section].map(row => {
      if (row.id === rowId) {
        return {
          ...row,
          columns: row.columns.map(col => {
            if (col.id === columnId) {
              return {
                ...col,
                components: col.components.map(c => 
                  c.id === updatedConfig.id ? updatedConfig : c
                ),
              };
            }
            return col;
          }),
        };
      }
      return row;
    });

    setCurrentTemplate({
      ...currentTemplate,
      sections: {
        ...currentTemplate.sections,
        [section]: updatedRows,
      },
    });

    setSelectedComponent(null);
  };

  const handleSave = async () => {
    if (!currentTemplate) return;

    try {
      const templateData = {
        ...currentTemplate,
        name: templateName,
      };

      if (currentTemplate.id) {
        await updateTemplate(currentTemplate.id, templateData);
        toast.success('Template updated successfully');
      } else {
        const { template } = await createTemplate(templateData);
        setCurrentTemplate(template);
        toast.success('Template created successfully');
      }
      
      await loadTemplates();
      
      // Navigate back to gallery if onBack is provided
      if (onBack) {
        setTimeout(() => {
          onBack();
        }, 1000);
      }
    } catch (error: any) {
      toast.error('Failed to save template');
      console.error(error);
    }
  };

  if (!currentTemplate) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8 space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {onBack && (
              <Button variant="ghost" onClick={onBack} size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Gallery
              </Button>
            )}
            <div>
              <h1 className="text-3xl">Template Builder</h1>
              <p className="text-gray-600 mt-1">Customize your invoice templates with drag and drop</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => setPreviewOpen(true)}>
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Template
            </Button>
          </div>
        </div>

        {/* Drag and Drop Instructions */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <GripVertical className="w-5 h-5 text-indigo-600 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-indigo-900">Drag & Drop Features</p>
              <div className="text-sm text-indigo-700 mt-1 space-y-1">
                <p>• <strong>Components:</strong> Drag components within a column or between columns</p>
                <p>• <strong>Columns:</strong> Use the "Drag Column" handle to reorder columns within a row</p>
                <p>• <strong>Configuration:</strong> Click the settings icon to customize each component</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Component Library */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Components</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {COMPONENT_TYPES.map((comp) => (
              <div
                key={comp.type}
                className="p-3 border rounded cursor-pointer hover:bg-gray-50 flex items-center space-x-2"
              >
                {comp.icon}
                <span className="text-sm">{comp.label}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Template Editor */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="space-y-4">
              <div>
                <Label>Template Name</Label>
                <Input
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  placeholder="Enter template name"
                />
              </div>
              <Tabs value={activeSection} onValueChange={(v) => setActiveSection(v as TemplateSection)}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="header">Header</TabsTrigger>
                  <TabsTrigger value="body">Body</TabsTrigger>
                  <TabsTrigger value="footer">Footer</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentTemplate.sections[activeSection].map((row) => (
              <Card key={row.id} className="bg-gray-50">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Row ({row.columns.length} columns)</span>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addColumnToRow(activeSection, row.id)}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add Column
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRow(activeSection, row.id)}
                      >
                        <Trash2 className="w-3 h-3 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragStart={(event) => handleDragStart(event, activeSection, row.id)}
                    onDragEnd={(event) => handleDragEnd(event, activeSection, row.id)}
                  >
                    {/* Column reordering */}
                    <SortableContext
                      items={row.columns.map(col => col.id)}
                      strategy={horizontalListSortingStrategy}
                    >
                      <div className="grid gap-4" style={{ gridTemplateColumns: row.columns.map(col => `${col.width}%`).join(' ') }}>
                        {row.columns.map((column) => (
                          <SortableColumn
                            key={column.id}
                            column={column}
                            section={activeSection}
                            rowId={row.id}
                            components={column.components}
                            onAddComponent={(columnId, componentType) => addComponent(activeSection, row.id, columnId, componentType)}
                            onRemoveComponent={(columnId, componentId) => removeComponent(activeSection, row.id, columnId, componentId)}
                            onConfigureComponent={(columnId, component) => handleConfigureComponent(activeSection, row.id, columnId, component)}
                            onRemoveColumn={(columnId) => removeColumn(activeSection, row.id, columnId)}
                          />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                </CardContent>
              </Card>
            ))}

            <Button onClick={() => addRow(activeSection)} variant="outline" className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Row
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="!max-w-none w-[min(95vw,calc(210mm+8rem))] h-[95vh] max-h-[95vh] p-0 gap-0 flex flex-col">
          <DialogHeader className="px-6 py-4 border-b shrink-0">
            <DialogTitle className="flex items-center space-x-2">
              <Eye className="w-5 h-5" />
              <span>Template Preview - A4 Document</span>
            </DialogTitle>
            <DialogDescription>
              This is how your template will look when printed or exported as PDF. All component configurations are applied.
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto px-6 py-6 bg-gray-200 min-h-0">
            <div className="mx-auto" style={{ width: '210mm' }}>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-blue-900">
                  <span className="font-medium">Preview Mode:</span> Showing sample data at actual A4 size (210mm × 297mm).
                  Actual invoices will use real client and product information.
                </p>
              </div>

              <div className="bg-white shadow-2xl" style={{ minHeight: '297mm' }}>
                <DocumentRenderer
                  template={currentTemplate}
                  document={{
                    type: 'invoice',
                    documentNumber: 'INV-00001',
                    documentDate: new Date().toISOString(),
                    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                    paymentTerms: 'Net 30',
                    notes: 'Thank you for your business! Payment is due within 30 days.',
                    terms: 'All sales are final. Late payments may incur additional fees.',
                    lineItems: [
                      {
                        id: '1',
                        description: 'Web Design Services',
                        quantity: 10,
                        unitPrice: 150.00,
                        taxRate: 10,
                        discount: 0,
                        total: 1500.00,
                      },
                      {
                        id: '2',
                        description: 'Logo Design',
                        quantity: 1,
                        unitPrice: 500.00,
                        taxRate: 10,
                        discount: 0,
                        total: 500.00,
                      },
                      {
                        id: '3',
                        description: 'Consulting Services',
                        quantity: 5,
                        unitPrice: 200.00,
                        taxRate: 10,
                        discount: 0,
                        total: 1000.00,
                      },
                    ],
                    subtotal: 3000.00,
                    taxAmount: 300.00,
                    total: 3300.00,
                    balanceDue: 3300.00,
                  }}
                  client={{
                    id: 'sample-client',
                    companyName: 'Acme Corporation',
                    contactPerson: 'John Smith',
                    email: 'john.smith@acme.com',
                    phone: '(555) 123-4567',
                    billingAddress: {
                      line1: '456 Client Avenue',
                      line2: 'Suite 200',
                      city: 'Los Angeles',
                      state: 'CA',
                      postalCode: '90001',
                      country: 'USA',
                    },
                    taxId: 'TX-987654321',
                  }}
                  settings={{
                    currency: '$',
                    taxRate: 10,
                    companyInfo: {
                      name: 'Your Company Name',
                      email: 'info@yourcompany.com',
                      phone: '(555) 987-6543',
                      website: 'www.yourcompany.com',
                      address: {
                        line1: '123 Business Street',
                        line2: 'Suite 100',
                        city: 'New York',
                        state: 'NY',
                        postalCode: '10001',
                        country: 'USA',
                      },
                      taxId: 'TX-123456789',
                      registrationNumber: 'REG-987654',
                    },
                  }}
                  showShadow={false}
                />
              </div>
            </div>
          </div>

          <div className="px-6 py-4 border-t bg-white flex justify-between items-center shrink-0">
            <div className="text-sm text-gray-600">
              A4 Size: 210mm × 297mm (8.27" × 11.69")
            </div>
            <Button onClick={() => setPreviewOpen(false)}>
              Close Preview
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Component Configurator */}
      <ComponentConfigurator
        component={selectedComponent?.component || null}
        open={configuratorOpen}
        onClose={() => {
          setConfiguratorOpen(false);
          setSelectedComponent(null);
        }}
        onSave={handleSaveComponentConfig}
      />
    </div>
  );
}
