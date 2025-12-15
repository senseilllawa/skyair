"use client";

import { useState } from "react";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import {
  Bed,
  Heart,
  MapPin,
  Share2,
  Star,
  Eye,
  Clock,
  Users,
} from "lucide-react";
import { Separator } from "@/shared/ui/separator";
import { Badge } from "@/shared/ui/badge";
import { Link } from "react-router-dom";
import type { Hotel } from "../type";

interface HotelCardProps {
  data: Hotel;
  onShare: (hotelName: string, hotelLink: string) => void;
}

export const HotelCard = ({ data, onShare }: HotelCardProps) => {
  const [viewMode] = useState<"list" | "grid">("list");
  const offer = data.offers[0];
  const imageUrl = data.googlePhoto || "/placeholder.svg?height=300&width=400";

  const nights = (() => {
    const checkIn = new Date(offer.checkInDate);
    const checkOut = new Date(offer.checkOutDate);
    return Math.ceil(
      (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
    );
  })();

  // Fixed logic for refundable check
  const isRefundable = (() => {
    const refundPolicy =
      offer.policiesRefundableCancellationRefund?.toLowerCase();
    return (
      refundPolicy?.includes("free") ||
      refundPolicy?.includes("refundable") ||
      refundPolicy?.includes("cancellation")
    );
  })();

  return (
    <Card
      key={data.hotelId}
      className="overflow-hidden hover:shadow-lg transition-all duration-300 group"
    >
      <div
        className={`${
          viewMode === "list" ? "flex flex-col md:flex-row" : "flex flex-col"
        }`}
      >
        {/* Hotel Image */}
        <div
          className={`${
            viewMode === "list" ? "md:w-80 w-full" : "w-full"
          } h-64 relative overflow-hidden`}
        >
          <img
            src={imageUrl || "/placeholder.svg"}
            alt={data.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
            >
              <Heart className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
              onClick={() => onShare(data.name, `/hotels/${data.hotelId}`)}
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="absolute bottom-3 left-3">
            <Badge
              className={`${
                isRefundable
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {isRefundable ? "Free Cancellation" : "Non-refundable"}
            </Badge>
          </div>
        </div>

        {/* Hotel Details */}
        <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-4 mb-4">
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                  {data.name}
                </h3>
                <div className="flex">
                  {Array.from(
                    { length: Math.floor(Number(data.googleRating) ?? 0) },
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    )
                  )}
                </div>
              </div>
              <div className="flex items-center text-gray-600 mb-2 text-sm">
                <MapPin className="w-4 h-4 mr-1" />
                <span>
                  {data.latitude && data.longitude
                    ? `${data.latitude} - ${data.longitude}, ${data.cityCode}`
                    : data.cityCode}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                {data.googleRating !== undefined && (
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{data.googleRating}</span>
                  </div>
                )}
                <Badge
                  variant="secondary"
                  className="text-xs flex items-center"
                >
                  <Eye className="w-3 h-3 mr-1" />
                  Popular
                </Badge>
              </div>
            </div>
            <div className="text-right sm:text-right min-w-[100px]">
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                {offer.priceCurrency} {offer.priceTotal}
              </div>
              <div className="text-sm text-gray-500">per night</div>
              <div className="text-xs text-gray-400">
                {offer.priceCurrency}{" "}
                {(Number(offer.priceTotal) * nights).toFixed(2)} total
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{offer.roomBedType}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{offer.guestsAdults} Guests</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span
                  className="truncate max-w-[150px]"
                  title={offer.policiesRefundableCancellationRefund}
                >
                  {offer.policiesRefundableCancellationRefund.length > 20
                    ? `${offer.policiesRefundableCancellationRefund.substring(
                        0,
                        20
                      )}...`
                    : offer.policiesRefundableCancellationRefund}
                </span>
              </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Link
                to={`/hotels/${data.offers[0].id}`}
                className="w-full sm:w-auto"
              >
                <Button className="w-full sm:px-6 flex items-center justify-center gap-1">
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
