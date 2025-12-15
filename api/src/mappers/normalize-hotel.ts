import { HotelDTO } from "@src/dto/hotel.dto";
import {
  RawHotelPricingResponse,
  RawHotelSearchResponse,
} from "@src/types/hotel.type";

type RawSearchDataItem = RawHotelSearchResponse["data"][number];
type RawPricingData = RawHotelPricingResponse["data"];

function normalizeHotelSearchItem(item: RawSearchDataItem): HotelDTO {
  return {
    hotelId: item.hotel.hotelId,
    chainCode: item.hotel.chainCode,
    dupeId: item.hotel.dupeId ?? undefined,
    name: item.hotel.name,
    cityCode: item.hotel.cityCode,
    latitude: item.hotel.latitude ?? undefined,
    longitude: item.hotel.longitude ?? undefined,
    available: item.available,
    offers: (item.offers ?? []).map((offer) => ({
      id: offer.id,
      checkInDate: offer.checkInDate,
      checkOutDate: offer.checkOutDate,
      rateCode: offer.rateCode,
      rateFamilyCode: offer.rateFamilyEstimated?.code ?? "",
      rateFamilyType: offer.rateFamilyEstimated?.type ?? "",
      commissionPercentage: offer.commission?.percentage ?? "0",
      roomType: offer.room?.type ?? "",
      roomCategory: offer.room?.typeEstimated?.category ?? "",
      roomBeds: offer.room?.typeEstimated?.beds ?? 0,
      roomBedType: offer.room?.typeEstimated?.bedType ?? "",
      roomDescription: offer.room?.description?.text ?? "",
      guestsAdults: offer.guests?.adults ?? 0,
      priceCurrency: offer.price?.currency ?? "",
      priceTotal: offer.price?.total ?? "0",
      priceAverage: offer.price?.variations?.average?.total ?? undefined,
      priceVariations:
        offer.price?.variations?.changes?.map((c) => ({
          startDate: c.startDate,
          endDate: c.endDate,
          base: c.base,
        })) ?? [],
      policiesCancellations: offer.policies?.cancellations ?? [],
      policiesPaymentType: offer.policies?.paymentType ?? "",
      policiesRefundableCancellationRefund:
        offer.policies?.refundable?.cancellationRefund ?? "",
      selfUrl: offer.self ?? "",
    })),
  };
}

function normalizeHotelPricingData(data: RawPricingData): HotelDTO {
  return {
    hotelId: data.hotel.hotelId,
    chainCode: data.hotel.chainCode,
    name: data.hotel.name,
    cityCode: data.hotel.cityCode,
    countryCode: data.hotel.address?.countryCode ?? "",
    amenities: data.hotel.amenities ?? [],
    available: data.available,
    offers: (data.offers ?? []).map((offer) => ({
      id: offer.id,
      checkInDate: offer.checkInDate,
      checkOutDate: offer.checkOutDate,
      rateCode: offer.rateCode,
      rateFamilyCode: offer.rateFamilyEstimated?.code ?? "",
      rateFamilyType: offer.rateFamilyEstimated?.type ?? "",
      commissionPercentage: offer.commission?.percentage ?? "0",
      roomType: offer.room?.type ?? "",
      roomCategory: offer.room?.typeEstimated?.category ?? "",
      roomBeds: offer.room?.typeEstimated?.beds ?? 0,
      roomBedType: offer.room?.typeEstimated?.bedType ?? "",
      roomDescription: offer.room?.description?.text ?? "",
      guestsAdults: offer.guests?.adults ?? 0,
      priceCurrency: offer.price?.currency ?? "",
      priceTotal: offer.price?.total ?? "0",
      priceBase: offer.price?.base ?? undefined,
      priceVariations:
        offer.price?.variations?.changes?.map((c) => ({
          startDate: c.startDate,
          endDate: c.endDate,
          base: c.base,
        })) ?? [],
      taxes:
        offer.price?.taxes?.map((t) => ({
          startDate: t.applicableDate?.start ?? "",
          endDate: t.applicableDate?.end ?? "",
          code: t.code ?? "",
          frequency: t.pricingFrequency ?? "",
          mode: t.pricingMode ?? "",
          percentage: t.percentage,
          amount: t.amount,
          currency: t.currency,
          included: t.included ?? false,
        })) ?? [],
      policiesCancellations: offer.policies?.cancellations ?? [],
      policiesPaymentType: offer.policies?.paymentType ?? "",
      policiesRefundableCancellationRefund:
        offer.policies?.refundable?.cancellationRefund ?? "",
      guaranteeDescription: offer.policies?.guarantee?.description?.text ?? "",
      guaranteeAcceptedCreditCards:
        offer.policies?.guarantee?.acceptedPayments?.creditCards ?? [],
      guaranteeCreditCardVendors:
        offer.policies?.guarantee?.acceptedPayments?.creditCardPolicies?.map(
          (cc) => cc.vendorCode
        ) ?? [],
      lengthOfStayMin:
        offer.policies?.lengthOfStay?.minimumLengthOfStay ?? undefined,
      lengthOfStayMax:
        offer.policies?.lengthOfStay?.maximumLengthOfStay ?? undefined,
      additionalDetailsDescriptions:
        offer.policies?.additionalDetails?.flatMap(
          (ad) => ad.description?.map((d) => d.text) ?? []
        ) ?? [],
    })),
  };
}

export function normalizeRawHotelResponse(
  raw: RawHotelSearchResponse | RawHotelPricingResponse
): HotelDTO | HotelDTO[] {
  if (Array.isArray((raw as RawHotelSearchResponse).data)) {
    const searchResponse = raw as RawHotelSearchResponse;
    return searchResponse.data.map(normalizeHotelSearchItem);
  } else {
    const pricingResponse = raw as RawHotelPricingResponse;
    return normalizeHotelPricingData(pricingResponse.data);
  }
}
