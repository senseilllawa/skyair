import { useState } from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/sheet";
import { Button } from "@/shared/ui/button";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Badge } from "@/shared/ui/badge";

interface CartProps {
  isMobile?: boolean;
}

const Cart = ({ isMobile = false }: CartProps) => {
  const { cartItems, removeFromCart, cartCount, clearCart } = useCart();
  const [isCartSheetOpen, setIsCartSheetOpen] = useState(false);

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
  };

  const calculateTotalPrice = () => {
    return cartItems
      .reduce((total, item) => {
        const price = Number.parseFloat(item.price);
        return total + (isNaN(price) ? 0 : price);
      }, 0)
      .toFixed(2);
  };

  return (
    <Sheet open={isCartSheetOpen} onOpenChange={setIsCartSheetOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`relative text-white hover:bg-white/10 backdrop-blur-sm ${
            !isMobile ? "border border-white/20 hover:border-white/30" : ""
          }`}
        >
          <ShoppingCart className={`${isMobile ? "h-5 w-5" : "h-4 w-4"}`} />
          {cartCount > 0 && (
            <Badge
              className={`absolute ${
                isMobile ? "-top-1 -right-1 h-4 w-4" : "-top-2 -right-2 h-5 w-5"
              } rounded-full p-0 flex items-center justify-center text-xs bg-red-500 hover:bg-red-600 ${
                isMobile ? "border border-white" : "border-2 border-white"
              }`}
            >
              {cartCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className={`w-[350px] sm:w-[450px] flex flex-col bg-white`}
      >
        <SheetHeader className="space-y-4 border-b border-gray-200 pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <ShoppingCart className="w-6 h-6 text-purple-600" />
              <span className="hidden sm:inline select-none">Your Cart</span>
              <span className="sm:hidden select-none">Cart</span>
              {cartCount > 0 && (
                <Badge className="ml-2 px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-semibold text-xs hover:bg-purple-200 transition-colors select-none">
                  {cartCount}
                </Badge>
              )}
            </SheetTitle>

            <div className="flex items-center gap-2 py-6">
              {cartCount > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearCart}
                  aria-label="Clear all items from cart"
                  className="group relative overflow-hidden bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 border border-red-200 hover:border-red-300 transition-all duration-200 rounded-lg px-4 py-2 font-medium select-none"
                >
                  <Trash2 className="w-4 h-4 transition-transform group-hover:scale-110" />
                  <span className="hidden sm:inline">Clear All</span>
                  <span className="sm:hidden">Clear</span>
                </Button>
              )}
            </div>
          </div>
        </SheetHeader>

        {cartCount === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-4">
              <ShoppingCart className="w-8 h-8 sm:w-10 sm:h-10 text-purple-500" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2 hidden sm:block">
              Your cart is empty
            </h3>
            <p className="text-gray-600 mb-4 sm:hidden">Your cart is empty</p>
            <p className="text-gray-500 mb-6 hidden sm:block">
              Start adding some great deals to get started!
            </p>
            <Button
              onClick={() => setIsCartSheetOpen(false)}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1">
              <div className="space-y-3 sm:space-y-4 p-2">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="group flex gap-4 p-4 border border-gray-200 rounded-xl bg-white/80 shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    {item.type === "hotel" && item.details?.imageUrl && (
                      <img
                        src={item.details.imageUrl || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg ring-1 ring-gray-300"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-gray-900 font-semibold text-sm sm:text-base line-clamp-1">
                        {item.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {item.type === "hotel"
                          ? `${item.details?.cityCode} | ${item.details?.checkInDate} - ${item.details?.checkOutDate}`
                          : "Flight details..."}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-purple-700 font-semibold text-sm sm:text-base">
                          ${item.price}
                          <span className="hidden sm:inline">
                            {" "}
                            {item.currency}
                          </span>
                        </span>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="space-y-3 sm:space-y-4 p-2 border-t">
              <div className="flex items-center justify-between text-base sm:text-lg font-semibold">
                <span className="text-gray-900">Total:</span>
                <span className="text-purple-700">
                  ${calculateTotalPrice()}{" "}
                  <span className="hidden sm:inline">USD</span>
                </span>
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white h-10 sm:h-12 font-medium shadow-lg hover:shadow-xl transition-all duration-200">
                <span className="hidden sm:inline">Proceed to Checkout</span>
                <span className="sm:hidden">Checkout</span>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default Cart;
