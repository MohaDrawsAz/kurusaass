import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { Header } from "@/components/Header";
import Swap from "@/pages/Swap";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Swap} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [mode, setMode] = useState<"lite" | "pro">("lite");
  const [walletAddress, setWalletAddress] = useState<string | undefined>(undefined);

  const handleConnectWallet = () => {
    // Mock wallet connection
    setWalletAddress("0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header
            mode={mode}
            onModeChange={setMode}
            onConnectWallet={handleConnectWallet}
            walletAddress={walletAddress}
          />
          <main>
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
