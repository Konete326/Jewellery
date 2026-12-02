import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  LogOut,
  Mail,
  ChevronDown,
  Images,
  Calendar,
  MapPin,
  Truck,
} from "lucide-react";
import { UserIcon, HeartIcon } from "@/components/icons";
import { logoutUser } from "@/lib/auth";

export function UserAccountMenu({ user, onOpenVault, vaultCount = 0 }) {
  const navigate = useNavigate();

  if (!user) {
    return (
      <Button asChild variant="outline" size="sm" className="h-9 text-xs px-4 rounded-md font-medium tracking-wider uppercase">
        <Link to="/auth" className="flex items-center gap-1.5">
          <UserIcon size={16} className="shrink-0" />
          <span>Sign In</span>
        </Link>
      </Button>
    );
  }

  const isAdmin = Boolean(user && (user.role === "admin" || user.isAdmin === true));
  const initials = (user.name || user.email || "U").charAt(0).toUpperCase();
  const displayName = user.name ? user.name.split(" ")[0] : "Account";

  const handleSignOut = () => {
    logoutUser();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex h-9 items-center gap-2 pl-1.5 pr-2.5 rounded-md border border-border/80 bg-background hover:bg-muted/50 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-amber-500/30"
          aria-label="User account menu"
        >
          <div className="size-6 rounded-full bg-muted border border-border text-foreground font-serif font-semibold text-[11px] flex items-center justify-center shrink-0">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="size-full rounded-full object-cover"
              />
            ) : (
              initials
            )}
          </div>
          <span className="text-xs font-medium text-foreground max-w-[90px] truncate">
            {displayName}
          </span>
          <ChevronDown className="size-3 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-64 p-2 rounded-lg border border-border/80 bg-popover shadow-md animate-in fade-in-0 zoom-in-95 duration-150"
      >
        <DropdownMenuLabel className="p-2 font-normal">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-muted border border-border text-foreground font-serif font-semibold text-base flex items-center justify-center shrink-0">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="size-full rounded-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-foreground truncate">
                {user.name || "Customer"}
              </span>
              <span className="text-[10px] text-muted-foreground truncate">
                {user.email}
              </span>
              <span className={`mt-1 text-[9px] font-mono tracking-widest uppercase font-semibold ${
                isAdmin ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground"
              }`}>
                {isAdmin ? "Administrator" : "Customer Account"}
              </span>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="my-1.5" />

        {isAdmin && (
          <>
            <DropdownMenuGroup>
              <DropdownMenuItem
                onSelect={() => navigate("/admin")}
                className="p-2 rounded-md cursor-pointer font-medium text-xs focus:bg-muted"
              >
                <div className="flex items-center gap-2.5 w-full">
                  <LayoutDashboard className="size-4 text-amber-700 dark:text-amber-400" />
                  <span className="flex-1">Admin Portal</span>
                  <span className="text-[10px] font-mono text-amber-700 dark:text-amber-400">→</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => navigate("/admin/inquiries")}
                className="p-2 rounded-md cursor-pointer text-xs"
              >
                <div className="flex items-center gap-2.5 w-full">
                  <Mail className="size-4 text-muted-foreground" />
                  <span>Client Inquiries</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => navigate("/admin/gallery")}
                className="p-2 rounded-md cursor-pointer text-xs"
              >
                <div className="flex items-center gap-2.5 w-full">
                  <Images className="size-4 text-muted-foreground" />
                  <span>Manage Gallery</span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator className="my-1.5" />
          </>
        )}

        <DropdownMenuGroup>
          <DropdownMenuItem
            onSelect={() => navigate("/track-order")}
            className="p-2 rounded-md cursor-pointer text-xs font-medium focus:bg-muted"
          >
            <div className="flex items-center gap-2.5 w-full">
              <Truck className="size-4 text-amber-700 dark:text-amber-400" />
              <span>Track Order</span>
            </div>
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => navigate("/account")}
            className="p-2 rounded-md cursor-pointer text-xs font-medium focus:bg-muted"
          >
            <div className="flex items-center gap-2.5 w-full">
              <MapPin className="size-4 text-amber-700 dark:text-amber-400" />
              <span>Saved Addresses</span>
            </div>
          </DropdownMenuItem>
          {onOpenVault && (
            <DropdownMenuItem
              onSelect={onOpenVault}
              className="p-2 rounded-md cursor-pointer text-xs flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <HeartIcon size={16} className="text-rose-500 shrink-0" />
                <span>Saved Items</span>
              </div>
              {vaultCount > 0 && (
                <span className="bg-muted text-foreground font-mono text-[10px] px-1.5 py-0.5 rounded-sm font-semibold">
                  {vaultCount}
                </span>
              )}
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            onSelect={() => navigate("/contact")}
            className="p-2 rounded-md cursor-pointer text-xs"
          >
            <div className="flex items-center gap-2.5 w-full">
              <Calendar className="size-4 text-neutral-600 dark:text-neutral-400" />
              <span>Book Showroom Visit</span>
            </div>
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => navigate("/contact")}
            className="p-2 rounded-md cursor-pointer text-xs"
          >
            <div className="flex items-center gap-2.5 w-full">
              <MapPin className="size-4 text-muted-foreground" />
              <span>Showroom Location</span>
            </div>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-1.5" />

        <DropdownMenuItem
          onClick={handleSignOut}
          className="p-2 rounded-md cursor-pointer text-xs text-destructive focus:bg-destructive/10 focus:text-destructive flex items-center gap-2.5"
        >
          <LogOut className="size-4" />
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
