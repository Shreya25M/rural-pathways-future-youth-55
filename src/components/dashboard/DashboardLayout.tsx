import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { 
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar
} from "@/components/ui/sidebar";
import { 
  Home, 
  BookOpen, 
  Briefcase, 
  User, 
  Info,
  Users,
  LogOut,
  ArrowLeft,
  FileText
} from "lucide-react";
import { getTranslation, type Language } from "@/lib/translations";

interface DashboardLayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  language?: string;
  showBackButton?: boolean;
}

const getNavigationItems = (t: (key: string) => string) => [
  { id: 'home', label: t('dashboard.tabs.home'), icon: Home },
  { id: 'courses', label: t('dashboard.tabs.learn'), icon: BookOpen },
  { id: 'jobs', label: t('dashboard.tabs.jobs'), icon: Briefcase },
  { id: 'resume', label: t('dashboard.tabs.resume'), icon: FileText },
  { id: 'profile', label: t('dashboard.tabs.profile'), icon: User },
  { id: 'about', label: t('navigation.about'), icon: Info },
  
];

export function DashboardLayout({ children, activeTab, onTabChange, onLogout, language = 'en', showBackButton = true }: DashboardLayoutProps) {
  const t = (key: string) => getTranslation(language as Language, key);
  
  const handleBack = () => {
    onTabChange('home');
  };
  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex">
        {/* Sidebar */}
        <AppSidebar 
          activeTab={activeTab} 
          onTabChange={onTabChange} 
          navigationItems={getNavigationItems(t)}
          t={t}
        />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white border-b shadow-sm sticky top-0 z-50">
            <div className="flex justify-between items-center h-16 px-4">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-xl font-bold text-primary">Rural Career Path</h1>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onLogout}
                className="text-destructive hover:text-destructive"
              >
                <LogOut className="w-4 h-4 mr-2" />
                {t('navigation.logout')}
              </Button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="max-w-7xl mx-auto">
              {showBackButton && activeTab !== 'home' && (
              <Button 
                variant="outline" 
                onClick={handleBack}
                className="mb-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('dashboard.tabs.home')}
              </Button>
              )}
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

interface AppSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  navigationItems: Array<{
    id: string;
    label: string;
    icon: any;
  }>;
  t: (key: string) => string;
}

function AppSidebar({ activeTab, onTabChange, navigationItems, t }: AppSidebarProps) {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t('navigation.navigation')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton 
                      onClick={() => onTabChange(item.id)}
                      className={isActive ? "bg-primary text-primary-foreground" : ""}
                    >
                      <Icon className="w-4 h-4" />
                      {!isCollapsed && <span>{item.label}</span>}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}