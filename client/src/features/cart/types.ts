export type CartItem = {
  id: string;
  type: "hotel" | "flight";
  name: string;
  price: string;
  currency: string;
  details: any;
};
