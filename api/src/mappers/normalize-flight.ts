import { FlightDto } from "@src/dto/flight.dto";
import { RawFlightSearchResponse } from "@src/types/flight.type";

export function normalizeRawToFlightDtos(
  data: RawFlightSearchResponse["data"]
): FlightDto[] {
  return data.map((raw) => ({
    type: raw.type,
    id: raw.id,
    source: raw.source,
    instantTicketingRequired: raw.instantTicketingRequired,
    nonHomogeneous: raw.nonHomogeneous,
    oneWay: raw.oneWay,
    isUpsellOffer: raw.isUpsellOffer,
    lastTicketingDate: raw.lastTicketingDate,
    lastTicketingDateTime: raw.lastTicketingDateTime,
    numberOfBookableSeats: raw.numberOfBookableSeats,
    validatingAirlineCodes: raw.validatingAirlineCodes,
    pricingOptions: {
      fareType: raw.pricingOptions.fareType,
      includedCheckedBagsOnly: raw.pricingOptions.includedCheckedBagsOnly,
    },
    price: {
      currency: raw.price.currency,
      total: raw.price.total,
      base: raw.price.base,
      grandTotal: raw.price.grandTotal,
      fees: raw.price.fees,
    },
    itineraries: raw.itineraries.map((itinerary) => ({
      duration: itinerary.duration,
      segments: itinerary.segments.map((seg) => ({
        id: seg.id,
        carrierCode: seg.carrierCode,
        number: seg.number,
        duration: seg.duration,
        numberOfStops: seg.numberOfStops,
        blacklistedInEU: seg.blacklistedInEU,
        departureIata: seg.departure.iataCode,
        departureAt: seg.departure.at,
        departureTerminal: seg.departure.terminal,
        arrivalIata: seg.arrival.iataCode,
        arrivalAt: seg.arrival.at,
        arrivalTerminal: seg.arrival.terminal,
        aircraftCode: seg.aircraft.code,
        operatingCarrierCode: seg.operating?.carrierCode,
      })),
    })),
    travelerPricings: raw.travelerPricings.map((tp) => ({
      travelerId: tp.travelerId,
      travelerType: tp.travelerType,
      fareOption: tp.fareOption,
      price: {
        currency: tp.price.currency,
        total: tp.price.total,
        base: tp.price.base,
      },
      fareDetailsBySegment: tp.fareDetailsBySegment.map((fd) => ({
        segmentId: fd.segmentId,
        cabin: fd.cabin,
        class: fd.class,
        fareBasis: fd.fareBasis,
        includedCheckedBags: fd.includedCheckedBags
          ? {
              weight: fd.includedCheckedBags.weight,
              weightUnit: fd.includedCheckedBags.weightUnit,
            }
          : undefined,
        includedCabinBags: fd.includedCabinBags
          ? {
              weight: fd.includedCabinBags.weight,
              weightUnit: fd.includedCabinBags.weightUnit,
            }
          : undefined,
      })),
    })),
  }));
}
