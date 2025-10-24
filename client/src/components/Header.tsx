import { Button } from "@/components/ui/button";
import { MoreHorizontal, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

interface HeaderProps {
  mode: "lite" | "pro";
  onModeChange: (mode: "lite" | "pro") => void;
  onConnectWallet: () => void;
  walletAddress?: string;
}

export function Header({ mode, onModeChange, onConnectWallet, walletAddress }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo and Mode Toggle */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
              <span className="text-lg font-bold text-primary-foreground">B</span>
            </div>
            <span className="hidden text-xl font-bold sm:inline">BULLZYDRA</span>
          </div>

          {/* Lite/Pro Toggle */}
          <div className="flex items-center rounded-full bg-card border border-card-border p-1">
            <button
              onClick={() => onModeChange("lite")}
              data-testid="button-mode-lite"
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                mode === "lite"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover-elevate"
              }`}
            >
              Lite
            </button>
            <button
              onClick={() => onModeChange("pro")}
              data-testid="button-mode-pro"
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                mode === "pro"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover-elevate"
              }`}
            >
              Pro
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <button
            data-testid="link-swap"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Swap
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                data-testid="button-more-menu"
                className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                More
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem data-testid="menu-item-discover">Discover</DropdownMenuItem>
              <DropdownMenuItem data-testid="menu-item-portfolio">Portfolio</DropdownMenuItem>
              <DropdownMenuItem data-testid="menu-item-launch">Launch</DropdownMenuItem>
              <DropdownMenuItem data-testid="menu-item-liquidity">Liquidity</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem data-testid="menu-item-docs">Documentation</DropdownMenuItem>
              <DropdownMenuItem data-testid="menu-item-support">Support</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            data-testid="button-search"
            className="hidden sm:flex"
          >
            <Search className="h-5 w-5" />
          </Button>
          
          {walletAddress ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  data-testid="button-wallet-connected"
                  className="font-mono text-sm"
                >
                  {`${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem data-testid="menu-item-copy-address">
                  Copy Address
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-view-explorer">
                  View on Explorer
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem data-testid="menu-item-disconnect" className="text-destructive">
                  Disconnect
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              onClick={onConnectWallet}
              data-testid="button-connect-wallet"
              variant="outline"
              className="font-medium"
            >
              Connect wallet
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
