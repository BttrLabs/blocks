"use client";

import { DownloadIcon, TypeIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

import { copyText } from "@/lib/copy";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "./ui/context-menu";

export function BrandContextMenu({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();


  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>

      <ContextMenuContent className="w-64">
        <ContextMenuItem
          onClick={() => {
            copyText("BTTR Labs");
            toast.success("Copied Brand Name");
          }}
        >
          <TypeIcon />
          Copy Brand Name
        </ContextMenuItem>

        <ContextMenuItem
          onClick={() => {
            const path = resolvedTheme === "light" ? "https://jannisarndt.com/images/bttr.svg" : "https://jannisarndt.com/images/bttr-white.svg";
            copyText(path);
            toast.success("Copied Logotype URL");
          }}
        >
          <TypeIcon />
          Copy Logo URL
        </ContextMenuItem>
        
        <ContextMenuItem asChild>
          <a href="/assets/brand.zip" download>
            <DownloadIcon />
            Download Brand Assets
          </a>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}