import React, { useState } from 'react';
import { AuthProvider, useAuth } from './components/AuthProvider';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { ClientManagement } from './components/ClientManagement';
import { ArticleManagement } from './components/ArticleManagement';
import { DocumentList } from './components/DocumentList';
import { InvoiceCreator } from './components/InvoiceCreator';
import { TemplateBuilder } from './components/TemplateBuilder';
import { TemplateGallery } from './components/TemplateGallery';
import { RecurringInvoices } from './components/RecurringInvoices';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Package, 
  Repeat, 
  Layout, 
  LogOut,
  Menu,
  X
} from 'lucide-react';

type Page = 'dashboard' | 'documents' | 'clients' | 'articles' | 'recurring' | 'templates' | 'template-builder' | 'invoice-creator';

interface NavigationData {
  documentId?: string;
  viewMode?: boolean;
  templateId?: string;
}

function AppContent() {
  const { user, signOut } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [navigationData, setNavigationData] = useState<NavigationData>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (page: Page, data?: NavigationData) => {
    setCurrentPage(page);
    setNavigationData(data || {});
    setMobileMenuOpen(false);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const navigationItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'documents' as Page, label: 'Documents', icon: <FileText className="w-5 h-5" /> },
    { id: 'clients' as Page, label: 'Clients', icon: <Users className="w-5 h-5" /> },
    { id: 'articles' as Page, label: 'Articles', icon: <Package className="w-5 h-5" /> },
    { id: 'recurring' as Page, label: 'Recurring', icon: <Repeat className="w-5 h-5" /> },
    { id: 'templates' as Page, label: 'Templates', icon: <Layout className="w-5 h-5" /> },
  ];

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow bg-indigo-700 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-4 py-5">
            <div className="flex items-center">
              <div className="bg-white text-indigo-700 p-2 rounded-lg">
                <FileText className="w-6 h-6" />
              </div>
              <span className="ml-3 text-white text-xl">Invoice Master</span>
            </div>
          </div>
          <div className="mt-5 flex-1 flex flex-col">
            <nav className="flex-1 px-2 pb-4 space-y-1">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`
                    w-full group flex items-center px-3 py-2 text-sm rounded-md transition-colors
                    ${currentPage === item.id
                      ? 'bg-indigo-800 text-white'
                      : 'text-indigo-100 hover:bg-indigo-600 hover:text-white'
                    }
                  `}
                >
                  {item.icon}
                  <span className="ml-3">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-indigo-800 p-4">
            <button
              onClick={handleSignOut}
              className="flex-shrink-0 w-full group block"
            >
              <div className="flex items-center text-indigo-100 hover:text-white transition-colors">
                <LogOut className="w-5 h-5" />
                <div className="ml-3">
                  <p className="text-sm">Sign Out</p>
                  <p className="text-xs text-indigo-300">{user.email}</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile menu button */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-indigo-700 z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center">
            <div className="bg-white text-indigo-700 p-2 rounded-lg">
              <FileText className="w-5 h-5" />
            </div>
            <span className="ml-3 text-white">Invoice Master</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white hover:bg-indigo-600"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-indigo-700 pt-16">
          <nav className="px-2 pb-4 space-y-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`
                  w-full group flex items-center px-3 py-3 text-base rounded-md transition-colors
                  ${currentPage === item.id
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-100 hover:bg-indigo-600 hover:text-white'
                  }
                `}
              >
                {item.icon}
                <span className="ml-3">{item.label}</span>
              </button>
            ))}
            <button
              onClick={handleSignOut}
              className="w-full group flex items-center px-3 py-3 text-base rounded-md text-indigo-100 hover:bg-indigo-600 hover:text-white transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="ml-3">Sign Out</span>
            </button>
          </nav>
        </div>
      )}

      {/* Main content */}
      <div className="md:pl-64 flex flex-col flex-1">
        <main className="flex-1 pt-16 md:pt-0">
          {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
          {currentPage === 'documents' && <DocumentList onNavigate={handleNavigate} />}
          {currentPage === 'clients' && <ClientManagement />}
          {currentPage === 'articles' && <ArticleManagement />}
          {currentPage === 'recurring' && <RecurringInvoices />}
          {currentPage === 'templates' && (
            <TemplateGallery
              onEditTemplate={(templateId) => handleNavigate('template-builder', { templateId })}
              onCreateTemplate={() => handleNavigate('template-builder')}
            />
          )}
          {currentPage === 'template-builder' && (
            <TemplateBuilder 
              templateId={navigationData.templateId}
              onBack={() => handleNavigate('templates')}
            />
          )}
          {currentPage === 'invoice-creator' && (
            <InvoiceCreator 
              onNavigate={handleNavigate} 
              documentId={navigationData.documentId}
              viewMode={navigationData.viewMode}
            />
          )}
        </main>
      </div>

      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
