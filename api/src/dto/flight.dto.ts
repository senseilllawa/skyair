export type FlightDto = {
  type: string;
  id: string;
  source: string;
  instantTicketingRequired: boolean;
  nonHomogeneous: boolean;
  oneWay: boolean;
  isUpsellOffer: boolean;
  lastTicketingDate: string;
  lastTicketingDateTime: string;
  numberOfBookableSeats: number;

  validatingAirlineCodes: string[];

  pricingOptions: {
    fareType: string[];
    includedCheckedBagsOnly: boolean;
  };

  price: {
    currency: string;
    total: string;
    base: string;
    grandTotal: string;
    fees: Array<{
      amount: string;
      type: string;
    }>;
  };

  itineraries: Array<{
    duration: string;
    segments: Array<{
      id: string;
      carrierCode: string;
      number: string;
      duration: string;
      numberOfStops: number;
      blacklistedInEU: boolean;

      departureIata: string;
      departureAt: string;
      departureTerminal?: string;

      arrivalIata: string;
      arrivalAt: string;
      arrivalTerminal?: string;

      aircraftCode: string;
      operatingCarrierCode?: string;
    }>;
  }>;

  travelerPricings: Array<{
    travelerId: string;
    travelerType: string;
    fareOption: string;
    price: {
      currency: string;
      total: string;
      base: string;
    };
    fareDetailsBySegment: Array<{
      segmentId: string;
      cabin: string;
      class: string;
      fareBasis: string;
      includedCheckedBags?: {
        weight: number;
        weightUnit: string;
      };
      includedCabinBags?: {
        weight: number;
        weightUnit: string;
      };
    }>;
  }>;
};
