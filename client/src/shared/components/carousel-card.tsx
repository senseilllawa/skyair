import { Star, MapPin, TrendingUp } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Separator } from "@/shared/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Progress } from "@/shared/ui/progress";
import { useNavigate } from "react-router";

interface CardProps {
  city: string;
  cityCode: string;
  image: string;
  country: string;
  price: number;
  rating: number;
  reviews: number;
  trending: boolean;
  category: string;
}

const CarouselCard = ({ value }: { value: CardProps }) => {
  const navigate = useNavigate();

  const handleViewFlightsClick = (cityIataCode: string) => {
    const departureDate = new Date().toISOString().split("T")[0];

    const url = `/flights?origin=LON&destination=${cityIataCode}&departureDate=${departureDate}&adults=1`;
    navigate(url);
  };

  const handleViewHotelsClick = (cityIataCode: string, cityName: string) => {
    const formattedToday = new Date().toISOString().split("T")[0];
    const formattedTomorrow = new Date(Date.now() + 86400000)
      .toISOString()
      .split("T")[0];

    const url = `/hotels?cityCode=${cityIataCode}&cityName=${encodeURIComponent(
      cityName
    )}&checkInDate=${formattedToday}&checkOutDate=${formattedTomorrow}&adults=1&roomQuantity=1`;
    navigate(url);
  };

  return (
    <Card className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-background to-muted/20">
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={value.image || "/placeholder.svg"}
          alt={value.city}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="flex gap-2">
            {value.trending && (
              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 shadow-lg">
                <TrendingUp className="h-3 w-3 mr-1" />
                Hot
              </Badge>
            )}
          </div>
          <Badge
            variant="secondary"
            className="bg-white/90 text-black backdrop-blur-sm"
          >
            <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
            {value.rating}
          </Badge>
        </div>

        {/* Location Info */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-end justify-between">
            <div className="text-white">
              <h3 className="text-2xl font-bold mb-1">{value.city}</h3>
              <div className="flex items-center gap-1 text-white/90">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{value.country}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white text-3xl font-bold">
                ${value.price}
              </div>
              <div className="text-white/80 text-sm">per person</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <CardContent className="p-6 space-y-4">
        {/* Rating and Reviews */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(value.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {value.reviews.toLocaleString()} reviews
            </span>
          </div>
          <Badge variant="outline" className="text-xs">
            {value.category.toUpperCase()}
          </Badge>
        </div>

        {/* Popularity Progress */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Popularity</span>
            <span className="text-sm text-muted-foreground">
              {Math.round((value.rating / 5) * 100)}%
            </span>
          </div>
          <Progress value={(value.rating / 5) * 100} className="h-2 bg-muted" />
        </div>

        <Separator className="my-4" />

        {/* Travelers Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <Avatar
                  key={i}
                  className="h-8 w-8 border-2 border-background shadow-sm"
                >
                  <AvatarImage src={`/placeholder.svg?height=32&width=32`} />
                  <AvatarFallback className="text-xs bg-gradient-to-br from-primary/20 to-primary/10">
                    {String.fromCharCode(65 + i)}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <div className="text-xs text-muted-foreground">
              <div className="font-medium">
                +{Math.floor(Math.random() * 100)} travelers
              </div>
              <div>booked this week</div>
            </div>
          </div>
        </div>
      </CardContent>

      {/* Footer with CTA */}
      <CardFooter className="p-6 pt-0">
        <div className="flex gap-3 w-full">
          <Button
            size="sm"
            onClick={() => handleViewFlightsClick(value.cityCode)}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <MapPin className="h-4 w-4 mr-2" />
            View flight
          </Button>
          <Button
            size="sm"
            onClick={() => handleViewHotelsClick(value.cityCode, value.city)}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <MapPin className="h-4 w-4 mr-2" />
            View hotel
          </Button>
        </div>
      </CardFooter>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </Card>
  );
};

export default CarouselCard;
