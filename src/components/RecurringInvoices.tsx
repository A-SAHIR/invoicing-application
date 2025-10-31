import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { getRecurringInvoices, createRecurringInvoice, updateRecurringInvoice, deleteRecurringInvoice, getClients } from '../utils/api';
import type { RecurringInvoice, Client, RecurringFrequency } from '../types';
import { Plus, Edit, Trash2, Play, Pause, Calendar } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';

export function RecurringInvoices() {
  const [recurringInvoices, setRecurringInvoices] = useState<RecurringInvoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingRecurring, setEditingRecurring] = useState<RecurringInvoice | null>(null);
  const [recurringToDelete, setRecurringToDelete] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    clientId: '',
    frequency: 'monthly' as RecurringFrequency,
    interval: 1,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    autoSend: false,
    emailNotification: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [recurringData, clientsData] = await Promise.all([
        getRecurringInvoices(),
        getClients()
      ]);
      setRecurringInvoices(recurringData.recurringInvoices);
      setClients(clientsData.clients);
    } catch (error: any) {
      toast.error('Failed to load recurring invoices');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      clientId: '',
      frequency: 'monthly',
      interval: 1,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      autoSend: false,
      emailNotification: true,
    });
    setEditingRecurring(null);
  };

  const handleEdit = (recurring: RecurringInvoice) => {
    setEditingRecurring(recurring);
    setFormData({
      clientId: recurring.clientId,
      frequency: recurring.frequency,
      interval: recurring.interval,
      startDate: recurring.startDate.split('T')[0],
      endDate: recurring.endDate ? recurring.endDate.split('T')[0] : '',
      autoSend: recurring.autoSend,
      emailNotification: recurring.emailNotification,
    });
    setDialogOpen(true);
  };

  const calculateNextGenerationDate = (startDate: string, frequency: RecurringFrequency, interval: number) => {
    const date = new Date(startDate);
    
    switch (frequency) {
      case 'daily':
        date.setDate(date.getDate() + interval);
        break;
      case 'weekly':
        date.setDate(date.getDate() + (interval * 7));
        break;
      case 'monthly':
        date.setMonth(date.getMonth() + interval);
        break;
    }
    
    return date.toISOString();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const nextGenerationDate = calculateNextGenerationDate(
        formData.startDate,
        formData.frequency,
        formData.interval
      );

      const recurringData = {
        ...formData,
        nextGenerationDate,
        templateData: {}, // This would be populated from a template or previous invoice
      };
      
      if (editingRecurring) {
        await updateRecurringInvoice(editingRecurring.id, recurringData);
        toast.success('Recurring invoice updated successfully');
      } else {
        await createRecurringInvoice(recurringData);
        toast.success('Recurring invoice created successfully');
      }
      
      await loadData();
      setDialogOpen(false);
      resetForm();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save recurring invoice');
    }
  };

  const handleToggleStatus = async (recurring: RecurringInvoice) => {
    try {
      const newStatus = recurring.status === 'active' ? 'paused' : 'active';
      await updateRecurringInvoice(recurring.id, { status: newStatus });
      toast.success(`Recurring invoice ${newStatus === 'active' ? 'activated' : 'paused'}`);
      await loadData();
    } catch (error: any) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!recurringToDelete) return;
    
    try {
      await deleteRecurringInvoice(recurringToDelete);
      toast.success('Recurring invoice deleted successfully');
      await loadData();
      setDeleteDialogOpen(false);
      setRecurringToDelete(null);
    } catch (error: any) {
      toast.error('Failed to delete recurring invoice');
    }
  };

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    return client?.companyName || 'Unknown Client';
  };

  const getFrequencyLabel = (frequency: RecurringFrequency, interval: number) => {
    const prefix = interval > 1 ? `Every ${interval} ` : '';
    
    switch (frequency) {
      case 'daily':
        return `${prefix}day${interval > 1 ? 's' : ''}`;
      case 'weekly':
        return `${prefix}week${interval > 1 ? 's' : ''}`;
      case 'monthly':
        return `${prefix}month${interval > 1 ? 's' : ''}`;
      default:
        return frequency;
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Recurring Invoices</h1>
          <p className="text-gray-600 mt-1">Automate your regular billing</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button size="lg">
              <Plus className="w-4 h-4 mr-2" />
              New Recurring Invoice
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingRecurring ? 'Edit Recurring Invoice' : 'Create Recurring Invoice'}
              </DialogTitle>
              <DialogDescription>
                Set up automatic invoice generation on a schedule
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Client</Label>
                <Select
                  value={formData.clientId}
                  onValueChange={(value) => setFormData({ ...formData, clientId: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select client" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map(client => (
                      <SelectItem key={client.id} value={client.id}>
                        {client.companyName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Frequency</Label>
                  <Select
                    value={formData.frequency}
                    onValueChange={(value: RecurringFrequency) => setFormData({ ...formData, frequency: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Interval</Label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.interval}
                    onChange={(e) => setFormData({ ...formData, interval: parseInt(e.target.value) || 1 })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date (Optional)</Label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto Send</Label>
                    <p className="text-sm text-gray-500">Automatically send invoices when generated</p>
                  </div>
                  <Switch
                    checked={formData.autoSend}
                    onCheckedChange={(checked) => setFormData({ ...formData, autoSend: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notification</Label>
                    <p className="text-sm text-gray-500">Notify you when invoices are generated</p>
                  </div>
                  <Switch
                    checked={formData.emailNotification}
                    onCheckedChange={(checked) => setFormData({ ...formData, emailNotification: checked })}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingRecurring ? 'Update' : 'Create'} Recurring Invoice
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Recurring Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : recurringInvoices.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No recurring invoices set up</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Next Generation</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Auto Send</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recurringInvoices.map((recurring) => (
                  <TableRow key={recurring.id}>
                    <TableCell>{getClientName(recurring.clientId)}</TableCell>
                    <TableCell>{getFrequencyLabel(recurring.frequency, recurring.interval)}</TableCell>
                    <TableCell>{new Date(recurring.startDate).toLocaleDateString()}</TableCell>
                    <TableCell>{new Date(recurring.nextGenerationDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge className={recurring.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'}>
                        {recurring.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{recurring.autoSend ? 'Yes' : 'No'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleStatus(recurring)}
                        >
                          {recurring.status === 'active' ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(recurring)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setRecurringToDelete(recurring.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this recurring invoice schedule. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
