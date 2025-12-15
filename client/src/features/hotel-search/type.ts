export type RoomConfig = {
  adults: number;
  children: number;
  childrenAges: number[];
};

export type Hotel = {
  hotelId: string;
  chainCode: string;
  dupeId?: string; // search
  name: string;
  cityCode: string;
  latitude?: number; // search
  longitude?: number; // search
  countryCode?: string; // pricing
  amenities?: string[]; // pricing

  available: boolean;

  offers: Array<{
    id: string;
    checkInDate: string;
    checkOutDate: string;
    rateCode: string;

    rateFamilyCode: string;
    rateFamilyType: string;

    commissionPercentage: string;

    roomType: string;
    roomCategory: string;
    roomBeds: number;
    roomBedType: string;
    roomDescription: string;

    guestsAdults: number;

    priceCurrency: string;
    priceTotal: string;
    priceBase?: string; // pricing
    priceAverage?: string;
    priceVariations?: Array<{
      startDate: string;
      endDate: string;
      base: string;
    }>;

    taxes?: Array<{
      startDate: string;
      endDate: string;
      code: string;
      frequency: string;
      mode: string;
      percentage?: string;
      amount?: string;
      currency?: string;
      included: boolean;
    }>;

    policiesCancellations: Array<{
      deadline: string;
      policyType: string;
    }>;
    policiesPaymentType: string;
    policiesRefundableCancellationRefund: string;

    guaranteeDescription?: string;
    guaranteeAcceptedCreditCards?: string[];
    guaranteeCreditCardVendors?: string[];

    lengthOfStayMin?: number;
    lengthOfStayMax?: number;

    additionalDetailsDescriptions?: string[];

    selfUrl?: string;
  }>;
  googlePhoto?: string;
  googleRating?: string;
};
