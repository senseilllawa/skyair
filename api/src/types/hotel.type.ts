export type RawHotelSearchResponse = {
  data: Array<{
    type: string;
    hotel: {
      type: string;
      hotelId: string;
      chainCode: string;
      dupeId: string;
      name: string;
      cityCode: string;
      latitude: number;
      longitude: number;
    };
    available: boolean;
    offers: Array<{
      id: string;
      checkInDate: string;
      checkOutDate: string;
      rateCode: string;
      rateFamilyEstimated: {
        code: string;
        type: string;
      };
      commission: {
        percentage: string;
      };
      room: {
        type: string;
        typeEstimated: {
          category: string;
          beds: number;
          bedType: string;
        };
        description: {
          text: string;
          lang: string;
        };
      };
      guests: {
        adults: number;
      };
      price: {
        currency: string;
        total: string;
        variations: {
          average: {
            total: string;
          };
          changes: Array<{
            startDate: string;
            endDate: string;
            base: string;
          }>;
        };
      };
      policies: {
        cancellations: Array<{
          deadline: string;
          policyType: string;
        }>;
        paymentType: string;
        refundable: {
          cancellationRefund: string;
        };
      };
      self: string;
    }>;
  }>;
  meta: {
    totalItems: number;
  };
};

export type RawHotelPricingResponse = {
  data: {
    type: string;
    hotel: {
      type: string;
      hotelId: string;
      chainCode: string;
      name: string;
      cityCode: string;
      address: {
        countryCode: string;
      };
      amenities: string[];
    };
    available: boolean;
    offers: Array<{
      id: string;
      checkInDate: string;
      checkOutDate: string;
      rateCode: string;
      rateFamilyEstimated: {
        code: string;
        type: string;
      };
      description: {
        text: string;
        lang: string;
      };
      commission: {
        percentage: string;
      };
      room: {
        type: string;
        typeEstimated: {
          category: string;
          beds: number;
          bedType: string;
        };
        description: {
          text: string;
          lang: string;
        };
      };
      guests: {
        adults: number;
      };
      price: {
        currency: string;
        base: string;
        total: string;
        taxes: Array<{
          applicableDate: {
            start: string;
            end: string;
          };
          code: string;
          pricingFrequency: string;
          pricingMode: string;
          percentage?: string;
          amount?: string;
          currency?: string;
          included: boolean;
        }>;
        variations: {
          changes: Array<{
            startDate: string;
            endDate: string;
            base: string;
          }>;
        };
      };
      policies: {
        cancellations: Array<{
          deadline: string;
          policyType: string;
        }>;
        guarantee: {
          description: {
            text: string;
          };
          acceptedPayments: {
            creditCards: string[];
            creditCardPolicies: Array<{
              vendorCode: string;
            }>;
          };
        };
        paymentType: string;
        refundable: {
          cancellationRefund: string;
        };
        lengthOfStay: {
          maximumLengthOfStay: number;
          minimumLengthOfStay: number;
        };
        additionalDetails: Array<{
          description: Array<{
            text: string;
          }>;
        }>;
      };
    }>;
  };
  meta: {
    lang: string;
  };
};
