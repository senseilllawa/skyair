import { useLocation } from "react-router-dom";
import { useMemo, useState, useCallback, useEffect } from "react";
import { useGetHotelOffersQuery } from "@/features/hotel-search/hotel-search.api";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/ui/accordion";
import { HotelSearchForm } from "@/features/hotel-search/hotel-search-form";
import { Filter, MapIcon, Search } from "lucide-react";
import { Button } from "@/shared/ui/button";

import { Input } from "@/shared/ui/input";
import { Card, CardHeader } from "@/shared/ui/card";
import { Label } from "@/shared/ui/label";
import { Slider } from "@/shared/ui/slider";
import { Checkbox } from "@/shared/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/sheet";
import { useMediaQuery } from "@/shared/hooks/use-media-query";
import type { Hotel } from "@/features/hotel-search/type";
import { HotelMap } from "@/features/hotel-search/components/hotel-map";
import { HotelCard } from "@/features/hotel-search/components/hotel-card";
import Spiner from "@/shared/components/spiner";

const HotelResults = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const [showMap, setShowMap] = useState(true);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [isMapSheetOpen, setIsMapSheetOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState("price");
  const [searchTerm, setSearchTerm] = useState("");
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const queryParams = useMemo(
    () => ({
      cityCode: searchParams.get("cityCode") || "",
      cityName: searchParams.get("cityName") || "",
      checkInDate: searchParams.get("checkInDate") || "",
      checkOutDate: searchParams.get("checkOutDate") || "",
      roomQuantity: Number(searchParams.get("roomQuantity") || "1"),
      adults: Number(searchParams.get("adults") || "1"),
    }),
    [location.search]
  );

  const { data, isFetching, isError, error } = useGetHotelOffersQuery(
    queryParams,
    {
      skip:
        !queryParams.cityCode ||
        !queryParams.cityName ||
        !queryParams.checkInDate ||
        !queryParams.checkOutDate,
    }
  );

  const hotels: Hotel[] = Array.isArray(data) ? data : [];

  const maxPrice = useMemo(() => {
    const prices = hotels.map(
      (hotel: any) => parseFloat(hotel.offers[0]?.price?.total) || 0
    );
    return Math.ceil(Math.max(...prices, 1000) / 100) * 100;
  }, [hotels]);

  useEffect(() => {
    setPriceRange([0, maxPrice]);
  }, [maxPrice]);

  const filteredAndSortedHotels = useMemo(() => {
    let currentHotels = hotels;

    if (searchTerm) {
      currentHotels = currentHotels.filter((hotel: any) =>
        hotel.hotel?.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    currentHotels = currentHotels.filter((hotel: any) => {
      const hotelPrice = parseFloat(hotel.offers[0]?.price?.total) || 0;
      return hotelPrice >= priceRange[0] && hotelPrice <= priceRange[1];
    });

    if (selectedStars.length > 0) {
      currentHotels = currentHotels.filter((hotel: any) => {
        const hotelRoundedRating = Math.floor(hotel.hotel?.rating || 0);
        return selectedStars.includes(hotelRoundedRating);
      });
    }

    currentHotels.sort((a: any, b: any) => {
      if (sortBy === "price") {
        const priceA = parseFloat(a.offers[0]?.price?.total) || 0;
        const priceB = parseFloat(b.offers[0]?.price?.total) || 0;
        return priceA - priceB;
      } else if (sortBy === "rating") {
        const ratingA = a.hotel?.rating || 0;
        const ratingB = b.hotel?.rating || 0;
        return ratingB - ratingA;
      }
      return 0;
    });

    return currentHotels;
  }, [hotels, priceRange, selectedStars, sortBy, searchTerm]);

  const handleShare = useCallback((hotelName: string, hotelLink: string) => {
    if (navigator.share) {
      navigator
        .share({
          title: `Check out this hotel: ${hotelName}`,
          url: hotelLink,
        })
        .catch(console.error);
    } else {
      navigator.clipboard
        .writeText(hotelLink)
        .then(() => alert(`Link copied to clipboard: ${hotelLink}`))
        .catch(console.error);
    }
  }, []);

  const handlePriceRangeChange = useCallback((value: number[]) => {
    setPriceRange(value as [number, number]);
  }, []);

  const handleStarChange = useCallback((star: number, checked: boolean) => {
    setSelectedStars((prevStars) =>
      checked
        ? [...prevStars, star].sort((a, b) => a - b)
        : prevStars.filter((s) => s !== star)
    );
  }, []);

  const handleSortChange = useCallback((value: string) => {
    setSortBy(value);
  }, []);

  const handleSearchInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
    },
    []
  );

  if (isFetching) {
    return <Spiner message="Loading hotels..." />;
  }

  if (isError) {
    return (
      <div className="text-center py-20 text-lg text-red-600">
        Error loading hotels: {(error as any)?.message || "Unknown error"}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 text-gray-800">
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger className="bg-purple-50 border border-purple-300 rounded-lg px-6 py-4 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full text-sm sm:text-base text-purple-800 gap-2 sm:gap-4">
              <div className="font-semibold truncate">
                {queryParams.cityName || queryParams.cityCode}
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-4 text-gray-700">
                <div>
                  {queryParams.checkInDate
                    ? new Date(queryParams.checkInDate).toLocaleDateString()
                    : "N/A"}{" "}
                  -{" "}
                  {queryParams.checkOutDate
                    ? new Date(queryParams.checkOutDate).toLocaleDateString()
                    : "N/A"}
                </div>
                <div>
                  {queryParams.adults} adult
                  {queryParams.adults !== 1 ? "s" : ""}
                </div>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <HotelSearchForm />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="bg-white sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Hotel Search Results
              </h1>
              <p className="text-gray-600">
                {queryParams.cityName} • {filteredAndSortedHotels.length} hotels
                found
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-3 sm:gap-4 w-full sm:w-auto">
              <div className="relative w-full sm:w-auto flex-grow">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  className="pl-10 w-full sm:w-[200px]"
                  placeholder="Search hotels..."
                  value={searchTerm}
                  onChange={handleSearchInputChange}
                />
              </div>

              <Sheet
                open={isFilterSheetOpen}
                onOpenChange={setIsFilterSheetOpen}
              >
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[300px] sm:w-[400px] overflow-auto pb-20"
                >
                  <div className="py-6 space-y-6">
                    <div>
                      <Label className="mb-2 block text-sm font-medium">
                        Price Range (${priceRange[0]} - ${priceRange[1]})
                      </Label>
                      <Slider
                        min={0}
                        max={maxPrice}
                        step={10}
                        value={priceRange}
                        onValueChange={handlePriceRangeChange}
                        className="w-[95%]"
                      />
                    </div>

                    <div>
                      <Label className="mb-2 block text-sm font-medium">
                        Star Rating
                      </Label>
                      <div className="flex flex-col gap-2">
                        {[5, 4, 3, 2, 1].map((star) => (
                          <div
                            key={star}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={`star-${star}`}
                              checked={selectedStars.includes(star)}
                              onCheckedChange={(checked) =>
                                handleStarChange(star, checked as boolean)
                              }
                            />
                            <label
                              htmlFor={`star-${star}`}
                              className="text-sm font-medium leading-none"
                            >
                              {star} Star{star !== 1 ? "s" : ""}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="mb-2 block text-sm font-medium">
                        Sort By
                      </Label>
                      <Select value={sortBy} onValueChange={handleSortChange}>
                        <SelectTrigger className="w-full sm:w-[180px]">
                          <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="price">
                            Price (Low to High)
                          </SelectItem>
                          <SelectItem value="rating">
                            Rating (High to Low)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      className="w-full mt-6"
                      onClick={() => setIsFilterSheetOpen(false)}
                    >
                      Apply Filters
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>

              {isMobile ? (
                <Sheet open={isMapSheetOpen} onOpenChange={setIsMapSheetOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      <MapIcon className="w-4 h-4 mr-2" />
                      Show Map
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="bottom"
                    className="h-[100vh] p-0 overflow-hidden flex flex-col"
                  >
                    <div className="px-4 py-3 border-b">
                      <h2 className="text-base font-semibold">
                        Hotel Locations
                      </h2>
                    </div>
                    <div className="flex-1">
                      <HotelMap hotels={filteredAndSortedHotels} />
                    </div>
                  </SheetContent>
                </Sheet>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowMap(!showMap)}
                  className="w-full sm:w-auto"
                >
                  <MapIcon className="w-4 h-4 mr-2" />
                  {showMap ? "Hide Map" : "Show Map"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 py-4">
        <div
          className={`${
            showMap && !isMobile ? "lg:w-2/3" : "w-full"
          } space-y-6`}
        >
          {filteredAndSortedHotels.map((hotel) => (
            <HotelCard key={hotel.hotelId} data={hotel} onShare={handleShare} />
          ))}
          {filteredAndSortedHotels.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No hotels found matching your criteria.
              </h3>
              <p className="text-gray-500">
                Try adjusting your filters or search terms.
              </p>
            </div>
          )}
        </div>

        {showMap && !isMobile && (
          <div className="lg:w-1/3 w-full">
            <Card className="sticky top-24 h-[calc(100vh-8rem)]">
              <CardHeader>
                <h3 className="font-semibold">Hotel Locations</h3>
              </CardHeader>
              <HotelMap hotels={filteredAndSortedHotels} />
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default HotelResults;
