"use client";
import { Input } from "@/components/ui/input";
import React from "react";
import { FiGrid } from "react-icons/fi";
import { HiOutlineBellAlert } from "react-icons/hi2";
import { IoSettingsOutline } from "react-icons/io5";
import { LiaFlagUsaSolid } from "react-icons/lia";
import { LuLogOut } from "react-icons/lu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SlUserFollowing } from "react-icons/sl";
import { PiUserSwitch } from "react-icons/pi";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { SidebarTrigger } from "./ui/sidebar";
const Navbar = () => {
  const { setTheme } = useTheme();

  return (
    <>
      <nav className="py-4 pr-4 flex justify-between items-center">
        {/* Left Part */}
        <div className=" flex gap-5 justify-between">
          <SidebarTrigger  />
          <h1 className="font-bold text-center text-xl">Dashboard</h1>
        </div>

        {/* right Part */}
        <div className="flex gap-8 items-center ">
          <Input
            className="w-[200px] rounded-full bg-gray-200"
            placeholder=" Search Something.."
          />
          <div className=" flex gap-3 items-center text-xl">
            <LiaFlagUsaSolid />
            <HiOutlineBellAlert />
            <FiGrid />
            <IoSettingsOutline />
            {/* theme menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <div className="flex gap-3 items-center">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <h2>Karan Negi</h2>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent sideOffset={10}>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                {" "}
                <SlUserFollowing className="h-[20px] w-[20px] mr-2" /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                {" "}
                <IoSettingsOutline className="h-[20px] w-[20px] mr-2" />{" "}
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <PiUserSwitch className="h-[20px] w-[20px] mr-2" /> Change User
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive">
                {" "}
                <LuLogOut className="h-[20px] w-[20px] mr-2" /> LogOut
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
