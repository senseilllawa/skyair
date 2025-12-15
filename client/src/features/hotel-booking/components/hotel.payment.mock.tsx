import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { useState } from "react";

interface HotelPaymentMockProps {
  open: boolean;
  onClose: () => void;
  total?: number;
}

export const HotelPaymentMock = ({
  open,
  onClose,
  total = 178.53,
}: HotelPaymentMockProps) => {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!/^\d{16}$/.test(cardNumber))
      newErrors.cardNumber = "Card number must be 16 digits.";
    if (!/^\d{2}\/\d{2}$/.test(expiry)) newErrors.expiry = "Use MM/YY format.";
    if (!/^\d{3}$/.test(cvc)) newErrors.cvc = "CVC must be 3 digits.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = () => {
    if (!validate()) return;
    setTimeout(() => {
      alert("Payment successful! (mock)");
      onClose();
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">
            Secure Payment
          </DialogTitle>
          <p className="text-sm text-gray-500">
            Enter your card details to pay securely with Flitt.
          </p>
        </DialogHeader>

        <div className="space-y-2">
          <Input
            placeholder="Card Number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            maxLength={16}
          />
          {errors.cardNumber && (
            <p className="text-red-500 text-xs">{errors.cardNumber}</p>
          )}

          <div className="flex gap-2">
            <div className="w-1/2">
              <Input
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                maxLength={5}
              />
              {errors.expiry && (
                <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>
              )}
            </div>
            <div className="w-1/2">
              <Input
                placeholder="CVC"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                maxLength={3}
              />
              {errors.cvc && (
                <p className="text-red-500 text-xs mt-1">{errors.cvc}</p>
              )}
            </div>
          </div>

          <Button
            className="w-full bg-black text-white hover:bg-gray-900 mt-4"
            onClick={handlePayment}
          >
            Pay €{total.toFixed(2)}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
