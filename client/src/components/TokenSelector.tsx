import { useState } from "react";
import { Check, Search, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TokenWithBalance } from "@shared/schema";

interface TokenSelectorProps {
  open: boolean;
  onClose: () => void;
  onSelectToken: (token: TokenWithBalance) => void;
  selectedToken?: TokenWithBalance;
  tokens: TokenWithBalance[];
}

export function TokenSelector({
  open,
  onClose,
  onSelectToken,
  selectedToken,
  tokens,
}: TokenSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const popularTokens = tokens.slice(0, 6);
  
  const filteredTokens = tokens.filter(
    (token) =>
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectToken = (token: TokenWithBalance) => {
    onSelectToken(token);
    onClose();
    setSearchQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md p-0" data-testid="dialog-token-selector">
        <DialogHeader className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle>Select a token</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-selector"
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="px-6 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, symbol, or address"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-token-search"
              className="pl-9 h-12"
            />
          </div>
        </div>

        {/* Popular Tokens */}
        {!searchQuery && (
          <div className="px-6 pb-4">
            <p className="text-sm font-medium text-muted-foreground mb-3">Popular tokens</p>
            <div className="flex flex-wrap gap-2">
              {popularTokens.map((token) => (
                <Button
                  key={token.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectToken(token)}
                  data-testid={`button-popular-${token.symbol.toLowerCase()}`}
                  className="h-8"
                >
                  <div className="flex items-center gap-1.5">
                    {token.logoUrl && (
                      <img
                        src={token.logoUrl}
                        alt={token.symbol}
                        className="h-4 w-4 rounded-full"
                      />
                    )}
                    <span className="font-medium">{token.symbol}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Token List */}
        <div className="max-h-[400px] overflow-y-auto">
          {filteredTokens.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm text-muted-foreground">No tokens found</p>
            </div>
          ) : (
            <div className="pb-2">
              {filteredTokens.map((token) => {
                const isSelected = selectedToken?.id === token.id;
                return (
                  <button
                    key={token.id}
                    onClick={() => handleSelectToken(token)}
                    data-testid={`button-token-${token.symbol.toLowerCase()}`}
                    className="flex w-full items-center justify-between px-6 py-3 hover-elevate transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {token.logoUrl ? (
                        <img
                          src={token.logoUrl}
                          alt={token.symbol}
                          className="h-9 w-9 rounded-full"
                        />
                      ) : (
                        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">
                            {token.symbol.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div className="flex flex-col items-start">
                        <span className="font-medium text-foreground">{token.symbol}</span>
                        <span className="text-sm text-muted-foreground">{token.name}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {token.balance && (
                        <div className="flex flex-col items-end">
                          <span className="font-mono text-sm font-medium">{token.balance}</span>
                          {token.balanceUSD && (
                            <span className="text-xs text-muted-foreground">
                              ${token.balanceUSD}
                            </span>
                          )}
                        </div>
                      )}
                      {isSelected && <Check className="h-5 w-5 text-primary" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
