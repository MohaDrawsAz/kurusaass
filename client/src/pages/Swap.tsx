import { useState, useEffect } from "react";
import { ChevronDown, RefreshCw, Settings, ArrowDownUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TokenSelector } from "@/components/TokenSelector";
import { SettingsModal } from "@/components/SettingsModal";
import { Token, TokenWithBalance, SwapSettings } from "@shared/schema";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Mock balances and USD values (would come from wallet in production)
const MOCK_BALANCES: Record<string, { balance: string; usdPrice: number }> = {
  MON: { balance: "1,234.56", usdPrice: 4.0 },
  USDC: { balance: "5,000.00", usdPrice: 1.0 },
  ETH: { balance: "2.5", usdPrice: 3400.0 },
  WETH: { balance: "1.25", usdPrice: 3400.0 },
  DAI: { balance: "10,000.00", usdPrice: 1.0 },
  USDT: { balance: "3,500.00", usdPrice: 1.0 },
};

export default function Swap() {
  const { toast } = useToast();
  
  // Fetch tokens from API
  const { data: tokens = [], isLoading: isLoadingTokens } = useQuery<Token[]>({
    queryKey: ["/api/tokens"],
  });

  // Fetch settings from API
  const { data: settingsData, isLoading: isLoadingSettings } = useQuery<SwapSettings>({
    queryKey: ["/api/settings"],
  });

  // Add balances to tokens
  const tokensWithBalances: TokenWithBalance[] = tokens.map((token) => {
    const mockData = MOCK_BALANCES[token.symbol];
    return {
      ...token,
      balance: mockData?.balance,
      balanceUSD: mockData 
        ? (parseFloat(mockData.balance.replace(/,/g, "")) * mockData.usdPrice).toFixed(2)
        : undefined,
      logoUrl: token.logoUrl || `https://via.placeholder.com/40/9333ea/ffffff?text=${token.symbol.charAt(0)}`,
    };
  });

  const [fromToken, setFromToken] = useState<TokenWithBalance | null>(null);
  const [toToken, setToToken] = useState<TokenWithBalance | null>(null);
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [showFromTokenSelector, setShowFromTokenSelector] = useState(false);
  const [showToTokenSelector, setShowToTokenSelector] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<SwapSettings | null>(null);
  const [exchangeRate, setExchangeRate] = useState<string>("0");
  const [isSwapping, setIsSwapping] = useState(false);

  // Set default tokens when data loads
  useEffect(() => {
    if (tokensWithBalances.length > 0 && !fromToken && !toToken) {
      setFromToken(tokensWithBalances[0]);
      setToToken(tokensWithBalances[1]);
    }
  }, [tokensWithBalances]);

  // Set settings when data loads
  useEffect(() => {
    if (settingsData && !settings) {
      setSettings(settingsData);
    }
  }, [settingsData]);

  // Update settings mutation
  const updateSettingsMutation = useMutation({
    mutationFn: async (newSettings: SwapSettings) => {
      const response = await apiRequest("PUT", "/api/settings", {
        userId: newSettings.userId,
        slippage: newSettings.slippage,
        deadline: newSettings.deadline,
        expertMode: newSettings.expertMode,
      });
      return await response.json() as SwapSettings;
    },
    onSuccess: (data: SwapSettings) => {
      setSettings(data);
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({
        title: "Settings saved",
        description: "Your swap settings have been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Fetch swap quote when amounts change
  useEffect(() => {
    const fetchQuote = async () => {
      // Skip quote fetch if we're in the middle of swapping tokens
      if (isSwapping) {
        setIsSwapping(false);
        return;
      }

      if (!fromToken || !toToken || !fromAmount || parseFloat(fromAmount) <= 0) {
        setToAmount("");
        setExchangeRate("0");
        return;
      }

      try {
        const response = await fetch(
          `/api/swap/quote?fromToken=${fromToken.address}&toToken=${toToken.address}&amount=${fromAmount}`
        );
        const quote = await response.json();
        setToAmount(quote.toAmount);
        setExchangeRate(quote.exchangeRate);
      } catch (error) {
        console.error("Failed to fetch quote:", error);
      }
    };

    const debounce = setTimeout(fetchQuote, 300);
    return () => clearTimeout(debounce);
  }, [fromAmount, fromToken, toToken, isSwapping]);

  const handleFromAmountChange = (value: string) => {
    // Only allow valid decimal numbers
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setFromAmount(value);
    }
  };

  const handleSwapTokens = () => {
    setIsSwapping(true);
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
    // Exchange rate will be updated by the useEffect when tokens change
  };

  const handleRefresh = () => {
    setFromAmount("");
    setToAmount("");
    setExchangeRate("0");
  };

  const fromUSD = fromToken && fromAmount && !isNaN(parseFloat(fromAmount))
    ? (parseFloat(fromAmount) * (MOCK_BALANCES[fromToken.symbol]?.usdPrice || 0)).toFixed(2)
    : "0";
  
  const toUSD = toToken && toAmount && !isNaN(parseFloat(toAmount))
    ? (parseFloat(toAmount) * (MOCK_BALANCES[toToken.symbol]?.usdPrice || 0)).toFixed(2)
    : "0";

  if (isLoadingTokens || isLoadingSettings || !fromToken || !toToken || !settings) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center p-4">
        <Card className="w-full max-w-[480px] border-card-border p-6 space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-12 w-12 rounded-full mx-auto" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-14 w-full" />
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <div className="w-full max-w-[480px]">
        <Card className="relative border-card-border p-4">
          {/* Top Actions */}
          <div className="mb-6 flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRefresh}
              data-testid="button-refresh"
              className="h-9 w-9"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSettings(true)}
              data-testid="button-settings"
              className="h-9 w-9"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>

          {/* You Pay Section */}
          <div className="mb-2 space-y-3">
            <label className="text-sm font-medium text-muted-foreground">You pay</label>
            <div className="rounded-2xl bg-muted/30 border border-border p-4">
              <div className="flex items-center justify-between gap-3">
                <Button
                  variant="ghost"
                  onClick={() => setShowFromTokenSelector(true)}
                  data-testid="button-select-from-token"
                  className="flex items-center gap-2 h-auto p-2 hover-elevate"
                >
                  {fromToken.logoUrl && (
                    <img
                      src={fromToken.logoUrl}
                      alt={fromToken.symbol}
                      className="h-7 w-7 rounded-full"
                    />
                  )}
                  <span className="text-lg font-semibold">{fromToken.symbol}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>

                <div className="flex-1 text-right">
                  <Input
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={fromAmount}
                    onChange={(e) => handleFromAmountChange(e.target.value)}
                    data-testid="input-from-amount"
                    className="border-0 bg-transparent text-right text-3xl font-medium p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0 tabular-nums"
                  />
                </div>
              </div>
              
              <div className="mt-2 flex items-center justify-between">
                <button
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => fromToken.balance && setFromAmount(fromToken.balance.replace(/,/g, ""))}
                  data-testid="button-from-balance"
                >
                  Balance: {fromToken.balance || "0.00"}
                </button>
                <span className="text-sm text-muted-foreground tabular-nums" data-testid="text-from-usd">
                  ≈ ${fromUSD}
                </span>
              </div>
            </div>
          </div>

          {/* Swap Direction Button */}
          <div className="relative flex justify-center -my-3 z-10">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSwapTokens}
              data-testid="button-swap-direction"
              className="h-10 w-10 rounded-full border-4 border-card bg-background hover-elevate active-elevate-2"
            >
              <ArrowDownUp className="h-4 w-4" />
            </Button>
          </div>

          {/* You Receive Section */}
          <div className="mb-6 space-y-3">
            <label className="text-sm font-medium text-muted-foreground">You receive</label>
            <div className="rounded-2xl bg-muted/30 border border-border p-4">
              <div className="flex items-center justify-between gap-3">
                <Button
                  variant="ghost"
                  onClick={() => setShowToTokenSelector(true)}
                  data-testid="button-select-to-token"
                  className="flex items-center gap-2 h-auto p-2 hover-elevate"
                >
                  {toToken.logoUrl && (
                    <img
                      src={toToken.logoUrl}
                      alt={toToken.symbol}
                      className="h-7 w-7 rounded-full"
                    />
                  )}
                  <span className="text-lg font-semibold">{toToken.symbol}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>

                <div className="flex-1 text-right">
                  <div className="text-right text-3xl font-medium tabular-nums" data-testid="input-to-amount">
                    {toAmount || "0.00"}
                  </div>
                </div>
              </div>
              
              <div className="mt-2 flex items-center justify-between">
                <button
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="button-to-balance"
                >
                  Balance: {toToken.balance || "0.00"}
                </button>
                <span className="text-sm text-muted-foreground tabular-nums" data-testid="text-to-usd">
                  ${toUSD}
                </span>
              </div>
            </div>
          </div>

          {/* Swap Details */}
          {fromAmount && toAmount && parseFloat(fromAmount) > 0 && (
            <div className="mb-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Rate</span>
                <span className="font-mono font-medium tabular-nums" data-testid="text-exchange-rate">
                  1 {fromToken.symbol} = {exchangeRate} {toToken.symbol}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Price impact</span>
                <span className="font-medium text-green-500 tabular-nums" data-testid="text-price-impact">
                  &lt; 0.01%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Fee</span>
                <span className="font-mono font-medium tabular-nums" data-testid="text-fee">
                  0.3%
                </span>
              </div>
            </div>
          )}

          {/* Swap Button */}
          <Button
            size="lg"
            className="w-full h-14 text-base font-semibold"
            data-testid="button-swap"
            disabled={!fromAmount || parseFloat(fromAmount) <= 0}
          >
            Connect wallet
          </Button>
        </Card>
      </div>

      {/* Modals */}
      <TokenSelector
        open={showFromTokenSelector}
        onClose={() => setShowFromTokenSelector(false)}
        onSelectToken={setFromToken}
        selectedToken={fromToken}
        tokens={tokensWithBalances}
      />
      <TokenSelector
        open={showToTokenSelector}
        onClose={() => setShowToTokenSelector(false)}
        onSelectToken={setToToken}
        selectedToken={toToken}
        tokens={tokensWithBalances}
      />
      <SettingsModal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onSaveSettings={(newSettings) => updateSettingsMutation.mutate(newSettings)}
      />
    </div>
  );
}
