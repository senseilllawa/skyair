import { useState } from "react";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";
import {
  ArrowLeft,
  Bed,
  Calendar,
  Heart,
  MapPin,
  Share2,
  Star,
  Users,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  UtensilsCrossed,
  Shield,
  Info,
  CheckCircle,
  XCircle,
  CreditCard,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useGetHotelPricingQuery } from "@/features/hotel-search/hotel-search.api";
import Spiner from "@/shared/components/spiner";

const HotelDetails = () => {
  const navigate = useNavigate();
  const { offerId } = useParams<{ offerId: string }>();
  const [openPayment, setOpenPayment] = useState(false);

  if (!offerId) {
    navigate("/not-found");
    return null;
  }

  const { data, isFetching } = useGetHotelPricingQuery({ offerId });

  if (isFetching) {
    return <Spiner message="Loading details..." />;
  }

  if (!data) return null;

  const primaryOffer = data.offers[0];

  const calculatePricing = () => {
    const basePrice = Number.parseFloat(primaryOffer.priceBase || "0");
    const totalPrice = Number.parseFloat(primaryOffer.priceTotal);

    let includedTaxes = 0;
    let excludedTaxes = 0;

    primaryOffer.taxes?.forEach((tax) => {
      if (tax.mode === "PERCENTAGE" && tax.percentage) {
        const taxAmount = (basePrice * Number.parseFloat(tax.percentage)) / 100;
        if (tax.included) {
          includedTaxes += taxAmount;
        } else {
          excludedTaxes += taxAmount;
        }
      } else if (tax.mode === "AMOUNT" && tax.amount) {
        const nights = Math.ceil(
          (new Date(primaryOffer.checkOutDate).getTime() -
            new Date(primaryOffer.checkInDate).getTime()) /
            (1000 * 60 * 60 * 24)
        );
        const taxAmount =
          tax.frequency === "PER_NIGHT"
            ? Number.parseFloat(tax.amount) * nights
            : Number.parseFloat(tax.amount);
        if (tax.included) {
          includedTaxes += taxAmount;
        } else {
          excludedTaxes += taxAmount;
        }
      }
    });

    return {
      basePrice,
      includedTaxes,
      excludedTaxes,
      totalPrice,
      finalTotal: totalPrice + excludedTaxes,
    };
  };

  const pricing = calculatePricing();
  const nights = Math.ceil(
    (new Date(primaryOffer.checkOutDate).getTime() -
      new Date(primaryOffer.checkInDate).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const getAmenityIcon = (amenity: string) => {
    const a = amenity.toLowerCase();
    if (a.includes("wifi") || a.includes("internet"))
      return <Wifi className="w-4 h-4" />;
    if (a.includes("parking") || a.includes("garage"))
      return <Car className="w-4 h-4" />;
    if (a.includes("breakfast") || a.includes("restaurant"))
      return <Coffee className="w-4 h-4" />;
    if (a.includes("gym") || a.includes("fitness"))
      return <Dumbbell className="w-4 h-4" />;
    if (a.includes("pool") || a.includes("spa"))
      return <Waves className="w-4 h-4" />;
    if (a.includes("dining") || a.includes("bar"))
      return <UtensilsCrossed className="w-4 h-4" />;
    return <Shield className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Results
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {data.name}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {data.cityCode}{" "}
                    {data.countryCode && `• ${data.countryCode}`}
                  </span>
                  {data.googleRating && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-sm">
                          {data.googleRating}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hotel Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  Hotel Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-lg mb-2">
                      Hotel Details
                    </h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>
                        <strong>Hotel ID:</strong> {data.hotelId}
                      </p>
                      <p>
                        <strong>Chain Code:</strong> {data.chainCode}
                      </p>
                      {data.latitude && data.longitude && (
                        <p>
                          <strong>Location:</strong> {data.latitude.toFixed(4)},{" "}
                          {data.longitude.toFixed(4)}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Availability</h4>
                    <div className="flex items-center gap-2">
                      {data.available ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-green-600 font-medium">
                            Available
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-red-500" />
                          <span className="text-red-600 font-medium">
                            Not Available
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Room Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bed className="w-5 h-5" />
                  Room Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-lg">
                        {primaryOffer.roomType}
                      </h4>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {primaryOffer.roomCategory}
                      </Badge>
                    </div>
                    <p className="text-gray-600">
                      {primaryOffer.roomDescription}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        {primaryOffer.roomBeds} {primaryOffer.roomBedType}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {primaryOffer.guestsAdults} Adults
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-semibold mb-2">Rate Information</h5>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>
                          <strong>Rate Code:</strong> {primaryOffer.rateCode}
                        </p>
                        <p>
                          <strong>Rate Family:</strong>{" "}
                          {primaryOffer.rateFamilyType}
                        </p>
                        <p>
                          <strong>Commission:</strong>{" "}
                          {primaryOffer.commissionPercentage}%
                        </p>
                      </div>
                    </div>
                    {primaryOffer.lengthOfStayMin &&
                      primaryOffer.lengthOfStayMax && (
                        <div>
                          <h5 className="font-semibold mb-2">
                            Stay Requirements
                          </h5>
                          <p className="text-sm text-gray-600">
                            Min: {primaryOffer.lengthOfStayMin} nights, Max:{" "}
                            {primaryOffer.lengthOfStayMax} nights
                          </p>
                        </div>
                      )}
                  </div>
                </div>

                {primaryOffer.additionalDetailsDescriptions && (
                  <div className="pt-4 border-t">
                    <h5 className="font-semibold mb-2">Room Features</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {primaryOffer.additionalDetailsDescriptions.map(
                        (detail, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            {detail}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Amenities */}
            {(data.amenities?.length ?? 0) > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Hotel Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {data.amenities?.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        {getAmenityIcon(amenity)}
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Policies */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Booking Policies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold mb-2">Cancellation Policy</h5>
                    <div className="text-sm text-gray-600 space-y-1">
                      {primaryOffer.policiesCancellations.map((policy, i) => (
                        <p key={i}>
                          <strong>
                            {policy.policyType.replace("_", " ")}:
                          </strong>{" "}
                          Until {new Date(policy.deadline).toLocaleString()}
                        </p>
                      ))}
                      <p>
                        <strong>Refund Type:</strong>{" "}
                        {primaryOffer.policiesRefundableCancellationRefund.replace(
                          "_",
                          " "
                        )}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-2">Payment & Guarantee</h5>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>
                        <strong>Payment Type:</strong>{" "}
                        {primaryOffer.policiesPaymentType}
                      </p>
                      <p>
                        <strong>Guarantee:</strong>{" "}
                        {primaryOffer.guaranteeDescription}
                      </p>
                      {primaryOffer.guaranteeAcceptedCreditCards && (
                        <div className="flex items-center gap-2 mt-2">
                          <CreditCard className="w-4 h-4" />
                          <span>
                            Accepts:{" "}
                            {primaryOffer.guaranteeAcceptedCreditCards.join(
                              ", "
                            )}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar - Booking Summary */}
          <div className="sticky top-24 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="flex gap-2 items-center">
                      <Calendar className="w-4 h-4" />
                      Check In
                    </span>
                    <span className="font-medium">
                      {new Date(primaryOffer.checkInDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex gap-2 items-center">
                      <Calendar className="w-4 h-4" />
                      Check Out
                    </span>
                    <span className="font-medium">
                      {new Date(primaryOffer.checkOutDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex gap-2 items-center">
                      <Users className="w-4 h-4" />
                      Guests
                    </span>
                    <span className="font-medium">
                      {primaryOffer.guestsAdults} Adults
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Duration</span>
                    <span className="font-medium">{nights} nights</span>
                  </div>
                </div>

                <Separator />

                {/* Detailed Pricing */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Base Price ({nights} nights)</span>
                    <span>
                      {primaryOffer.priceCurrency}{" "}
                      {pricing.basePrice.toFixed(2)}
                    </span>
                  </div>

                  {pricing.includedTaxes > 0 && (
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Taxes & Fees (included)</span>
                      <span>
                        {primaryOffer.priceCurrency}{" "}
                        {pricing.includedTaxes.toFixed(2)}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm font-medium border-t pt-2">
                    <span>Subtotal</span>
                    <span>
                      {primaryOffer.priceCurrency}{" "}
                      {pricing.totalPrice.toFixed(2)}
                    </span>
                  </div>

                  {pricing.excludedTaxes > 0 && (
                    <>
                      <div className="flex justify-between text-sm text-orange-600">
                        <span>Additional Taxes (pay at hotel)</span>
                        <span>
                          {primaryOffer.priceCurrency}{" "}
                          {pricing.excludedTaxes.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between font-bold text-lg pt-2 border-t">
                        <span>Total Amount</span>
                        <span className="text-primary">
                          {primaryOffer.priceCurrency}{" "}
                          {pricing.finalTotal.toFixed(2)}
                        </span>
                      </div>
                    </>
                  )}

                  {pricing.excludedTaxes === 0 && (
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>Total Amount</span>
                      <span className="text-primary">
                        {primaryOffer.priceCurrency}{" "}
                        {pricing.totalPrice.toFixed(2)}
                      </span>
                    </div>
                  )}

                  <div className="text-xs text-gray-500 mt-2">
                    Average per night: {primaryOffer.priceCurrency}{" "}
                    {primaryOffer.priceAverage}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button className="w-full" size="lg">
                    Book Now
                  </Button>
                  <Button
                    className="w-full bg-black text-white hover:bg-gray-900"
                    size="lg"
                    onClick={() => setOpenPayment(true)}
                  >
                    Pay Now
                  </Button>
                </div>

                <div className="text-xs text-gray-500 text-center mt-2 space-y-1">
                  <p>
                    Free cancellation until{" "}
                    {new Date(
                      primaryOffer.policiesCancellations[0]?.deadline
                    ).toLocaleString()}
                  </p>
                  {pricing.excludedTaxes > 0 && (
                    <p className="text-orange-600">
                      * Additional taxes to be paid at hotel
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Payment Modal Placeholder */}
      {openPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Payment Processing</h3>
            <p className="text-gray-600 mb-4">
              Payment modal would be implemented here.
            </p>
            <Button onClick={() => setOpenPayment(false)} className="w-full">
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelDetails;
