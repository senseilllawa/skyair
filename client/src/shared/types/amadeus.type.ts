export type FlightOffer = {
  type: "flight-offer";
  id: string;
  source: string;
  instantTicketingRequired: boolean;
  nonHomogeneous: boolean;
  oneWay: boolean;
  lastTicketingDate: string;
  lastTicketingDateTime: string;
  numberOfBookableSeats: number;
  itineraries: Itinerary[];
  price: FlightPrice;
  pricingOptions: PricingOptions;
  validatingAirlineCodes: string[];
  travelerPricings: TravelerPricing[];
  seatMapsAvailable?: boolean;
};

export type Itinerary = {
  duration: string;
  segments: FlightSegment[];
};

export type FlightSegment = {
  id: string;
  departure: {
    iataCode: string;
    terminal?: string;
    at: string;
  };
  arrival: {
    iataCode: string;
    terminal?: string;
    at: string;
  };
  carrierCode: string;
  number: string;
  aircraft: {
    code: string;
    seatMapUrl?: string;
  };
  operating?: {
    carrierCode: string;
  };
  duration: string;
  stops: FlightStop[];
  blacklistedInEU?: boolean;
  cabinLayout?: CabinLayout;
};

export type FlightStop = {
  iataCode: string;
  duration?: string;
  arrivalAt: string;
  departureAt: string;
};

export type FlightPrice = {
  currency: string;
  total: string;
  base: string;
  fees: Fee[];
  grandTotal: string;
};

export type Fee = {
  amount: string;
  type: string;
};

export type PricingOptions = {
  fareType: string[];
  includedCheckedBagsOnly: boolean;
};

export type TravelerPricing = {
  travelerId: string;
  fareOption: string;
  travelerType: string;
  price: TravelerPrice;
  fareDetailsBySegment: FareDetails[];
  selectedSeats?: SelectedSeat[];
};

export type TravelerPrice = {
  currency: string;
  total: string;
  base: string;
};

export type FareDetails = {
  segmentId: string;
  cabin: string;
  fareBasis: string;
  class: string;
  includedCheckedBags?: {
    quantity: number;
    weight?: number;
    weightUnit?: string;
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
  class: string;
  available: boolean;
  price?: SeatPrice;
  characteristics: SeatCharacteristic[];
  row: number;
  column: number;
  section: 'front' | 'middle' | 'rear';
  emergencyExit?: boolean;
};

export type SeatPrice = {
  amount: string;
  currency: string;
  feeType?: string;
};

export type SeatCharacteristic = 
  | 'WINDOW' 
  | 'AISLE' 
  | 'MIDDLE' 
  | 'EXTRA_LEGROOM' 
  | 'BULKHEAD'
  | 'EXIT_ROW'
  | 'PREFERRED'
  | 'STANDARD';

export type SeatMap = {
  flightId: string;
  segmentId: string;
  cabin: CabinLayout;
  seats: SeatInfo[];
  warnings?: string[];
};

export type SelectedSeat = {
  segmentId: string;
  seatNumber: string;
  price?: SeatPrice;
  characteristics: SeatCharacteristic[];
};

export type SeatReservationRequest = {
  flightId: string;
  segmentId: string;
  seatNumber: string;
  travelerId: string;
  holdTime?: number;
};

export type SeatReservationResponse = {
  reservationId: string;
  status: 'HOLD' | 'CONFIRMED' | 'EXPIRED';
  expiresAt: string;
  seat: {
    number: string;
    segmentId: string;
    characteristics: SeatCharacteristic[];
  };
  price?: SeatPrice;
};

export type FlightOffersResponse = {
  meta?: { 
    count: number;
    links?: {
      self: string;
      next?: string;
      last?: string;
    };
  };
  data: FlightOffer[];
  dictionaries?: {
    aircraft: Record<string, string>;
    carriers: Record<string, string>;
    currencies: Record<string, string>;
    locations?: Record<string, string>;
  };
};

export type BookingConfirmation = {
  reservationId: string;
  paymentMethod?: string;
  contactDetails?: {
    email: string;
    phone: string;
  };
};

export type BookingResponse = {
  success: boolean;
  bookingReference: string;
  tickets: {
    number: string;
    status: string;
  }[];
};