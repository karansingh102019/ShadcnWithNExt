import {
  LuHouse,
  LuInbox,
  LuCalendar,
  LuSearch,
  LuSettings,
  LuLogOut,
} from "react-icons/lu";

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
} from "@/components/ui/sidebar";

import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import { SlUserFollowing } from "react-icons/sl";
import { PiUserSwitch } from "react-icons/pi";
import { IoSettingsOutline } from "react-icons/io5";

const items = [
  { title: "Home", url: "/", icon: LuHouse },
  { title: "Inbox", url: "#", icon: LuInbox },
  { title: "Calendar", url: "#", icon: LuCalendar },
  { title: "Search", url: "#", icon: LuSearch },
  { title: "Settings", url: "#", icon: LuSettings },
];

export function AppSidebar() {
  return (
    <Sidebar>
      {/* Logo Section */}
      <SidebarHeader className="flex flex-col gap-4 items-center justify-center py-6">
        <Link href="/" className="flex flex-row items-center gap-2">
          <h1 className="text-base font-semibold">ADMINTO</h1>
        </Link>
        {/* Dropdown Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex flex-col  justify-center gap-3 items-center focus:outline-none">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <h2 className="text-lg font-medium flex flex-col">
                Karan Negi
                <span className="text-sm font-light text-center">Admin Head</span>
              </h2>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={10} className="w-48">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <SlUserFollowing className="h-5 w-5 mr-2" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IoSettingsOutline className="h-5 w-5 mr-2" /> Settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              <PiUserSwitch className="h-5 w-5 mr-2" /> Change User
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              <LuLogOut className="h-5 w-5 mr-2" /> Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarHeader>

      {/* Menu Section */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className="flex items-center gap-2 group-data-[state=collapsed]:justify-center">
                      <item.icon className="text-xl shrink-0 group-data-[state=collapsed]:text-lg" />
                      <span className="group-data-[state=collapsed]:hidden">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
}
