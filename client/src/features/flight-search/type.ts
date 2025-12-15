export type PassengerCounts = {
  adults: number;
  children: number;
  infants: number;
};

export type TravelClass = "economy" | "premium_economy" | "business" | "first";
export type TripType = "roundtrip" | "oneway";

export type Flight = {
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

export type FareDetails = {
  segmentId: string;
  cabin: string;
  class: string;
  includedCheckedBags?: {
    quantity: number;
    weight?: number;
    weightUnit?: string;
  };
  includedCabinBags?: {
    quantity: number;
  };
  seatAvailability?: SeatAvailability;
};

export type SeatAvailability = {
  available: number;
  total: number;
  byClass?: Record<string, { available: number; total: number }>;
};

export type CabinLayout = {
  rows: number;
  columns: number;
  cabinClass: string;
  configuration: string;
  wingPosition?: {
    startRow: number;
    endRow: number;
  };
  exitRows?: number[];
};

export type SeatInfo = {
  number: string;
  cabin: string;
  travelerPricing?: Array<{
    fareDetailsBySegment?: Array<{
      seat?: {
        amount: string;
        currency: string;
        isChargeable: boolean;
      };
    }>;
  }>;
  characteristics: SeatCharacteristic[];
  row: number;
  column: string;
  section?: "front" | "middle" | "rear";
  emergencyExit?: boolean;
};

export type SeatCharacteristic =
  | "window"
  | "aisle"
  | "middle"
  | "extraLegroom"
  | "bulkhead"
  | "restrictedRecline"
  | "preferred"
  | "standard";

export type FlightSeatMap = {
  flightId: string;
  decks: Array<{
    deckType: string;
    deckConfiguration: {
      width: number;
      length: number;
    };
    seats: SeatInfo[];
  }>;
  warnings?: string[];
};

export type SeatReservation = {
  reservationId: string;
  flightId: string;
  segmentId: string;
  seatNumber: string | null;
  travelerId: string;
  expiresAt: string;
  pricePaid?: {
    amount: string;
    currency: string;
  };
};

export type SeatReservationRequest = {
  flightId: string;
  segmentId: string;
  seatNumber?: string | null;
  travelerId: string;
  holdTime?: number;
};

export type SeatReservationResponse = {
  success: boolean;
  reservation: SeatReservation;
  paymentUrl?: string;
};
