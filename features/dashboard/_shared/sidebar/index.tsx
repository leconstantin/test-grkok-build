"use client";

import {
  BarChart3Icon,
  CommandIcon,
  ContactRoundIcon,
  LayoutDashboardIcon,
  SearchIcon,
  ShieldAlertIcon,
  UsersIcon,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Authenticated, AuthLoading } from "convex/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { EllipsisVerticalIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { NavDocuments } from "@/features/dashboard/_shared/sidebar/nav-documents";
import { NavMain } from "@/features/dashboard/_shared/sidebar/nav-main";
import { NavUser } from "@/features/dashboard/_shared/sidebar/nav-user";

const data = {
  navMain: [
    {
      title: "Overview",
      url: "/dashboard",
      icon: <LayoutDashboardIcon />,
    },
    {
      title: "Search",
      url: "/search",
      icon: <SearchIcon />,
    },
    {
      title: "Visitors",
      url: "/visitors",
      icon: <UsersIcon />,
    },
    {
      title: "Insights",
      url: "/insights",
      icon: <BarChart3Icon />,
    },
  ],

  navSecondary: [
    {
      title: "Hosts",
      url: "/hosts",
      icon: <ContactRoundIcon />,
    },
    {
      title: "Watchlist",
      url: "/watchlist",
      icon: <ShieldAlertIcon />,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<Link href="/dashboard" />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">{siteConfig.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} pathname={pathname} />
        <NavDocuments items={data.navSecondary} pathname={pathname} />
        <SidebarGroup className="mt-auto px-4">
          <SidebarMenuButton
            className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground mt-auto flex min-w-8 items-center justify-center rounded-full text-center font-medium duration-200 ease-linear"
            tooltip="Quick Create"
          >
            <span>New</span>
          </SidebarMenuButton>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
 <Authenticated>
          <NavUser />
        </Authenticated>
        <AuthLoading>
          <SidebarMenuButton className="aria-expanded:bg-muted" size="lg">
            <Skeleton className="size-8 rounded-full" />
            <div className="grid flex-1 gap-1 text-left text-sm leading-tight">
              <Skeleton className="h-2 w-30" />
              <Skeleton className="h-2 w-15" />
            </div>
            <EllipsisVerticalIcon className="ml-auto size-4 text-muted-foreground" />
          </SidebarMenuButton>
        </AuthLoading>
      </SidebarFooter>
    </Sidebar>
  );
}
