'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Building2,
  Users,
  CreditCard,
  Megaphone,
  BarChart3,
  Settings,
  ShieldCheck,
  ChevronDown,
  LogOut,
  Store,
  Activity,
  FileText,
  Bell,
} from 'lucide-react';
import { useAuthStore } from '@/lib/stores/auth-store';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface NavItem {
  title: string;
  url: string;
  icon: React.ElementType;
  children?: { title: string; url: string }[];
}

const mainNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    url: '/admin',
    icon: LayoutDashboard,
  },
  {
    title: 'Companies',
    url: '/admin/companies',
    icon: Building2,
    children: [
      { title: 'All Companies', url: '/admin/companies' },
      { title: 'Create New', url: '/admin/companies/new' },
      { title: 'Pending Approval', url: '/admin/companies/pending' },
    ],
  },
  {
    title: 'Users',
    url: '/admin/users',
    icon: Users,
    children: [
      { title: 'All Users', url: '/admin/users' },
      { title: 'Admins', url: '/admin/users/admins' },
      { title: 'Activity Log', url: '/admin/users/activity' },
    ],
  },
  {
    title: 'Subscriptions',
    url: '/admin/subscriptions',
    icon: CreditCard,
    children: [
      { title: 'All Plans', url: '/admin/subscriptions' },
      { title: 'Billing History', url: '/admin/subscriptions/billing' },
      { title: 'Revenue', url: '/admin/subscriptions/revenue' },
    ],
  },
  {
    title: 'Advertisements',
    url: '/admin/ads',
    icon: Megaphone,
    children: [
      { title: 'All Ads', url: '/admin/ads' },
      { title: 'Create Ad', url: '/admin/ads/new' },
      { title: 'Analytics', url: '/admin/ads/analytics' },
    ],
  },
];

const systemNavItems: NavItem[] = [
  {
    title: 'Analytics',
    url: '/admin/analytics',
    icon: BarChart3,
    children: [
      { title: 'Overview', url: '/admin/analytics' },
      { title: 'Sales Trends', url: '/admin/analytics/sales' },
      { title: 'User Activity', url: '/admin/analytics/users' },
    ],
  },
  {
    title: 'System',
    url: '/admin/system',
    icon: Activity,
    children: [
      { title: 'Health', url: '/admin/system' },
      { title: 'Logs', url: '/admin/system/logs' },
      { title: 'Notifications', url: '/admin/system/notifications' },
    ],
  },
  {
    title: 'Reports',
    url: '/admin/reports',
    icon: FileText,
  },
  {
    title: 'Settings',
    url: '/admin/settings',
    icon: Settings,
    children: [
      { title: 'General', url: '/admin/settings' },
      { title: 'Email', url: '/admin/settings/email' },
      { title: 'Security', url: '/admin/settings/security' },
    ],
  },
];

export function AdminSidebar({ side = "left" }: { side?: "left" | "right" }) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { state } = useSidebar();

  const isActive = (url: string, hasChildren?: boolean) => {
    if (hasChildren) {
      return pathname.startsWith(url);
    }
    return pathname === url;
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Sidebar side={side} variant="sidebar" collapsible="icon" className="border-r border-white/10">
      <SidebarHeader className="border-b border-white/10 bg-slate-900/50 px-5 py-6 relative group/header">
        <SidebarTrigger 
          className={cn(
            "absolute -right-3 top-8 z-20 size-7 rounded-full border border-white/20 bg-slate-900 text-white shadow-md transition-all hover:bg-indigo-600 hover:text-white",
            state === "collapsed" && "right-1/2 translate-x-1/2 top-4"
          )} 
        />
        <div className={cn("flex items-center justify-center", state === "expanded" && "hidden")}>
           <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-lg">
              <ShieldCheck className="size-5" />
            </div>
        </div>
        <SidebarMenu className={cn(state === "collapsed" && "hidden")}>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="w-full !h-auto min-h-14 cursor-default items-start rounded-2xl border border-white/10 bg-white/5 px-3 py-3 hover:bg-white/5 active:bg-white/5">
              <div className="mt-0.5 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-lg">
                <ShieldCheck className="size-5.5" />
              </div>
              <div className="ml-3 flex flex-1 flex-col gap-1 text-left min-w-0">
                <span className="text-base font-bold leading-tight text-white whitespace-normal break-words">Super Admin</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65 whitespace-normal break-words">Management Panel</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="space-y-6 px-4 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className={cn(
            "mb-2 rounded-xl bg-white/5 px-4 py-5 text-[11px] font-black uppercase tracking-[0.22em] text-white/60",
            state === "collapsed" && "hidden"
          )}>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {mainNavItems.map((item) => (
                <React.Fragment key={item.title}>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild={!item.children}
                      tooltip={item.title}
                      isActive={isActive(item.url, !!item.children)}
                      className={cn(
                        "flex min-h-13 items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-[15px] font-semibold text-white/75 shadow-sm transition-all duration-150 hover:border-white/10 hover:bg-white/6 hover:text-white hover:shadow-md data-[active=true]:border-indigo-400/20 data-[active=true]:bg-indigo-600 data-[active=true]:text-white",
                        state === "collapsed" && "px-0 justify-center min-h-10 w-10 mx-auto"
                      )}
                    >
                      {item.children ? (
                        <Collapsible
                          defaultOpen={isActive(item.url, true)}
                          className="w-full group/collapsible"
                        >
                          <CollapsibleTrigger asChild>
                            <div className="flex items-center w-full">
                              <item.icon className={cn("mr-3 size-5 shrink-0", state === "collapsed" && "mr-0 size-6")} />
                              <span className={cn("flex-1", state === "collapsed" && "hidden")}>{item.title}</span>
                              <ChevronDown className={cn("ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180", state === "collapsed" && "hidden")} />
                            </div>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <SidebarMenuSub className={cn("mt-1 ml-4 border-white/10", state === "collapsed" && "hidden")}>
                              {item.children.map((child) => (
                                <SidebarMenuSubItem key={child.title}>
                                  <SidebarMenuSubButton asChild isActive={pathname === child.url}>
                                    <Link href={child.url} className="text-white/60 hover:text-white">
                                      {child.title}
                                    </Link>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </Collapsible>
                      ) : (
                        <Link href={item.url} className="flex items-center w-full">
                          <item.icon className={cn("mr-3 size-5 shrink-0", state === "collapsed" && "mr-0 size-6")} />
                          <span className={cn("flex-1", state === "collapsed" && "hidden")}>{item.title}</span>
                        </Link>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </React.Fragment>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={cn(
            "mb-2 rounded-xl bg-white/5 px-4 py-5 text-[11px] font-black uppercase tracking-[0.22em] text-white/60",
            state === "collapsed" && "hidden"
          )}>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {systemNavItems.map((item) => (
                <React.Fragment key={item.title}>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild={!item.children}
                      tooltip={item.title}
                      isActive={isActive(item.url, !!item.children)}
                      className={cn(
                        "flex min-h-13 items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-[15px] font-semibold text-white/75 shadow-sm transition-all duration-150 hover:border-white/10 hover:bg-white/6 hover:text-white hover:shadow-md data-[active=true]:border-indigo-400/20 data-[active=true]:bg-indigo-600 data-[active=true]:text-white",
                        state === "collapsed" && "px-0 justify-center min-h-10 w-10 mx-auto"
                      )}
                    >
                      {item.children ? (
                        <Collapsible
                          defaultOpen={isActive(item.url, true)}
                          className="w-full group/collapsible"
                        >
                          <CollapsibleTrigger asChild>
                            <div className="flex items-center w-full">
                              <item.icon className={cn("mr-3 size-5 shrink-0", state === "collapsed" && "mr-0 size-6")} />
                              <span className={cn("flex-1", state === "collapsed" && "hidden")}>{item.title}</span>
                              <ChevronDown className={cn("ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180", state === "collapsed" && "hidden")} />
                            </div>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <SidebarMenuSub className={cn("mt-1 ml-4 border-white/10", state === "collapsed" && "hidden")}>
                              {item.children.map((child) => (
                                <SidebarMenuSubItem key={child.title}>
                                  <SidebarMenuSubButton asChild isActive={pathname === child.url}>
                                    <Link href={child.url} className="text-white/60 hover:text-white">
                                      {child.title}
                                    </Link>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </Collapsible>
                      ) : (
                        <Link href={item.url} className="flex items-center w-full">
                          <item.icon className={cn("mr-3 size-5 shrink-0", state === "collapsed" && "mr-0 size-6")} />
                          <span className={cn("flex-1", state === "collapsed" && "hidden")}>{item.title}</span>
                        </Link>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </React.Fragment>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="mb-2 rounded-xl bg-white/5 px-4 py-5 text-[11px] font-black uppercase tracking-[0.22em] text-white/55">
            Quick Actions
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Back to Shop" className="flex min-h-12 items-center gap-3 rounded-2xl border border-emerald-500/10 px-4 py-3 text-[15px] font-semibold text-emerald-300/80 transition-all duration-150 hover:bg-emerald-500/10 hover:text-emerald-300">
                  <Link href="/dashboard">
                    <Store className="mr-3 size-5" />
                    <span>Back to Shop</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-white/10 bg-slate-900/50 px-4 py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" className={cn("w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-3 shadow-sm hover:bg-white/10", state === "collapsed" && "px-0 justify-center w-10 mx-auto h-10")}>
                  <Avatar className={cn("size-10", state === "collapsed" && "size-8")}>
                    <AvatarFallback className="bg-indigo-600 text-white text-sm">
                      {user ? getInitials(user.name) : 'A'}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn("ml-3 flex flex-1 flex-col gap-1 text-left leading-tight", state === "collapsed" && "hidden")}>
                    <span className="truncate text-sm font-semibold text-white">
                      {user?.name || 'Admin'}
                    </span>
                    <span className="truncate text-xs text-white/60">
                      {user?.email || 'admin@v7.com'}
                    </span>
                  </div>
                  <ChevronDown className={cn("ml-auto size-4 text-white/60", state === "collapsed" && "hidden")} />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56 bg-slate-900 border-white/10 text-white"
                align="end"
                side="top"
              >
                <DropdownMenuItem asChild className="focus:bg-white/10 focus:text-white cursor-pointer">
                  <Link href="/admin/settings" className="flex items-center w-full">
                    <Settings className="mr-2 size-4 opacity-70" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="focus:bg-white/10 focus:text-white cursor-pointer">
                  <Link href="/admin/system/notifications" className="flex items-center w-full">
                    <Bell className="mr-2 size-4 opacity-70" />
                    <span>Notifications</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/5" />
                <DropdownMenuItem
                  onClick={logout}
                  className="text-red-400 focus:bg-red-500/10 focus:text-red-400 cursor-pointer"
                >
                  <LogOut className="mr-2 size-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
