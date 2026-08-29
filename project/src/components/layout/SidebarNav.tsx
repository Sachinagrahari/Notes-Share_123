
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, UploadCloud, Library, User, Bot } from "lucide-react"; // Removed LogIn
import { cn } from "@/lib/utils";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const navItems = [
  { href: "/", label: "Search Notes", icon: Search },
  { href: "/upload", label: "Upload Note", icon: UploadCloud },
  { href: "/library", label: "My Library", icon: Library },
  { href: "/chatbot", label: "Study Bot", icon: Bot },
  { href: "/profile", label: "Profile", icon: User },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <a>
                <item.icon />
                <span>{item.label}</span>
              </a>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
