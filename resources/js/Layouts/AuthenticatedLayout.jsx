import ApplicationLogo from "@/Components/ApplicationLogo";
import Dropdown from "@/Components/Dropdown";
import { Link, usePage } from "@inertiajs/react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Home, FileText, Settings, LogOut } from "lucide-react";

export default function AuthenticatedLayout({ header, children }) {
  const user = usePage().props.auth.user;

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full ">
        {/* Sidebar */}
        <Sidebar className="bg-white w-">
          {/* Logo */}
          <div className="flex items-center justify-start px-6 h-16 gap-5 ">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="font-semibold">{user.name}</span>

          </div>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link
                        href={route("dashboard")}
                        className="flex items-center">
                        <Home className="mr-2 h-4 w-4" /> Dashboard
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href={route("notes")} className="flex items-center">
                        <FileText className="mr-2 h-4 w-4" /> Notes
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link
                        href={route("profile.edit")}
                        className="flex items-center">
                        <Settings className="mr-2 h-4 w-4" /> Settings
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-auto pb-5">
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className="flex items-center">
                        <LogOut className="mr-2 h-4 w-4 " /> Logout
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        {/* Main Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Bar */}
          {/* Page Content */}
          <main className="flex-1 overflow-y-auto  bg-gray-50">
            <div className="">{children}</div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
