import { useState } from "react";
import { X, AlertTriangle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { SwapSettings } from "@shared/schema";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: SwapSettings;
  onSaveSettings: (settings: SwapSettings) => void;
}

const SLIPPAGE_PRESETS = ["0.1", "0.5", "1.0"];

export function SettingsModal({
  open,
  onClose,
  settings,
  onSaveSettings,
}: SettingsModalProps) {
  const [slippage, setSlippage] = useState(settings.slippage);
  const [customSlippage, setCustomSlippage] = useState("");
  const [deadline, setDeadline] = useState(settings.deadline.toString());
  const [expertMode, setExpertMode] = useState(settings.expertMode);

  const isCustomSlippage = !SLIPPAGE_PRESETS.includes(slippage);

  const handleSlippagePreset = (value: string) => {
    setSlippage(value);
    setCustomSlippage("");
  };

  const handleCustomSlippage = (value: string) => {
    setCustomSlippage(value);
    if (value && !isNaN(parseFloat(value))) {
      setSlippage(value);
    }
  };

  const handleSave = () => {
    onSaveSettings({
      ...settings,
      slippage,
      deadline: parseInt(deadline) || 20,
      expertMode,
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md" data-testid="dialog-settings">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Settings</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-settings"
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Slippage Tolerance */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Slippage tolerance</Label>
            <div className="flex gap-2">
              {SLIPPAGE_PRESETS.map((preset) => (
                <Button
                  key={preset}
                  variant={slippage === preset ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleSlippagePreset(preset)}
                  data-testid={`button-slippage-${preset}`}
                  className="flex-1"
                >
                  {preset}%
                </Button>
              ))}
              <div className="relative flex-1">
                <Input
                  type="number"
                  step="0.1"
                  min="0"
                  max="50"
                  placeholder="Custom"
                  value={customSlippage}
                  onChange={(e) => handleCustomSlippage(e.target.value)}
                  data-testid="input-slippage-custom"
                  className="pr-6 h-9"
                />
                {customSlippage && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">%</span>}
              </div>
            </div>
            {parseFloat(slippage) > 5 && (
              <div className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3">
                <AlertTriangle className="h-4 w-4 text-destructive mt-0.5" />
                <p className="text-xs text-destructive">
                  High slippage tolerance may result in unfavorable trade execution
                </p>
              </div>
            )}
          </div>

          {/* Transaction Deadline */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Transaction deadline</Label>
            <div className="relative">
              <Input
                type="number"
                min="1"
                max="4320"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                data-testid="input-deadline"
                className="pr-20"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                minutes
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Your transaction will revert if it is pending for longer than this period
            </p>
          </div>

          {/* Expert Mode */}
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Label htmlFor="expert-mode" className="text-sm font-medium cursor-pointer">
                  Expert mode
                </Label>
                <div className="rounded-full bg-destructive/10 px-2 py-0.5">
                  <span className="text-xs font-medium text-destructive">Advanced</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Bypass confirmation modals and allow high price impact trades
              </p>
            </div>
            <Switch
              id="expert-mode"
              checked={expertMode}
              onCheckedChange={setExpertMode}
              data-testid="switch-expert-mode"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
            data-testid="button-cancel-settings"
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            data-testid="button-save-settings"
            className="flex-1"
          >
            Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
