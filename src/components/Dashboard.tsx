import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { getDocuments, getClients } from '../utils/api';
import type { Document, Client } from '../types';
import { FileText, Users, DollarSign, Clock, Plus, TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface DashboardProps {
  onNavigate: (page: string, data?: any) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [docsData, clientsData] = await Promise.all([
        getDocuments(),
        getClients()
      ]);
      setDocuments(docsData.documents);
      setClients(clientsData.clients);
    } catch (error: any) {
      toast.error('Failed to load dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const invoices = documents.filter(d => d.type === 'invoice');
  const totalRevenue = invoices.reduce((sum, inv) => sum + (inv.total || 0), 0);
  const outstandingBalance = invoices
    .filter(inv => inv.status !== 'paid')
    .reduce((sum, inv) => sum + ((inv.balanceDue || inv.total) || 0), 0);
  const overdueInvoices = invoices.filter(inv => {
    if (inv.status === 'paid') return false;
    if (!inv.dueDate) return false;
    return new Date(inv.dueDate) < new Date();
  });

  const recentDocuments = [...documents]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-500';
      case 'sent': return 'bg-blue-500';
      case 'overdue': return 'bg-red-500';
      case 'draft': return 'bg-gray-500';
      default: return 'bg-yellow-500';
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's an overview of your business.</p>
        </div>
        <Button onClick={() => onNavigate('invoice-creator')} size="lg">
          <Plus className="w-4 h-4 mr-2" />
          New Invoice
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">
              From {invoices.length} invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Outstanding</CardTitle>
            <Clock className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${outstandingBalance.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">
              Unpaid invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{clients.length}</div>
            <p className="text-xs text-gray-500 mt-1">
              Active clients
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Overdue</CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{overdueInvoices.length}</div>
            <p className="text-xs text-gray-500 mt-1">
              Requires attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Documents */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Documents</CardTitle>
              <CardDescription>Your latest invoices, quotes, and purchase orders</CardDescription>
            </div>
            <Button variant="outline" onClick={() => onNavigate('documents')}>
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {recentDocuments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No documents yet</p>
              <Button 
                onClick={() => onNavigate('invoice-creator')} 
                variant="link"
                className="mt-2"
              >
                Create your first invoice
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => onNavigate('invoice-creator', { documentId: doc.id })}
                >
                  <div className="flex items-center space-x-3">
                    <div className="bg-indigo-100 text-indigo-600 p-2 rounded">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium">{doc.documentNumber}</p>
                      <p className="text-sm text-gray-500">
                        {doc.type.charAt(0).toUpperCase() + doc.type.slice(1)} • {new Date(doc.documentDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <p className="font-medium">${doc.total.toFixed(2)}</p>
                      <Badge className={getStatusColor(doc.status)}>
                        {doc.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('invoice-creator')}>
          <CardHeader>
            <FileText className="w-8 h-8 text-indigo-600 mb-2" />
            <CardTitle>Create Invoice</CardTitle>
            <CardDescription>Generate a new invoice for your client</CardDescription>
          </CardHeader>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('clients')}>
          <CardHeader>
            <Users className="w-8 h-8 text-indigo-600 mb-2" />
            <CardTitle>Manage Clients</CardTitle>
            <CardDescription>Add or edit your client information</CardDescription>
          </CardHeader>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('templates')}>
          <CardHeader>
            <FileText className="w-8 h-8 text-indigo-600 mb-2" />
            <CardTitle>Template Builder</CardTitle>
            <CardDescription>Customize your invoice templates</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
