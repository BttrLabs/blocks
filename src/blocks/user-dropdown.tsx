"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

export default function UserDropdown() {
  const user = {
    name: "Jannis",
    email: "jannis@bttr.sh",
    avatar: "https://avatars.githubusercontent.com/u/97911053?v=4",
  }

  const handleSignOut = () => {
    toast.promise(
      new Promise<void>((resolve) => setTimeout(resolve, 2000)),
      {
        loading: "Signing out...",
        success: "Successfully logged out",
        error: "Failed to log out",
      }
    )
  }

  return (
    <div className="flex items-center justify-center">
      <div className="bg-popover text-popover-foreground overflow-hidden rounded-md border p-1 shadow-md w-56">
        {/* User Info */}
        <div className="flex items-center gap-2 px-2 py-1.5 text-left text-sm">
          <Avatar className="h-8 w-8 rounded-lg">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="rounded-lg">JD</AvatarFallback>
          </Avatar>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium">{user.name}</span>
            <span className="truncate text-xs text-muted-foreground">{user.email}</span>
          </div>
        </div>
  
        {/* Menu Items */}
        <div className="mt-2 flex flex-col">
          <Button variant="ghost" className="w-full justify-start text-sm hover:bg-accent focus:bg-accent px-2">
            Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sm hover:bg-accent focus:bg-accent px-2">
            Billing
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sm hover:bg-accent focus:bg-accent px-2">
            Settings
          </Button>
          
          <div className="px-1">
            <Separator className="my-1" />
          </div>
  
          <Button variant="ghost" className="w-full justify-start text-sm hover:bg-accent focus:bg-accent px-2">
            Support
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sm px-2" disabled>
            API
          </Button>
          
          <div className="px-1">
            <Separator className="my-1" />
          </div>
  
          <Button variant="ghost" className="w-full justify-start text-sm hover:bg-accent focus:bg-accent px-2" onClick={handleSignOut}>
            Log out
          </Button>
        </div>
      </div>
    </div>
  )
}
