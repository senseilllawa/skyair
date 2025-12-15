import type React from "react";
import { Globe, Star, MapPin, Users, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import HeroBanner from "@/shared/components/hero-banner";
import FlightSearch from "@/shared/components/search-block";
import CarouselCard from "@/shared/components/carousel-card";
import { Card, CardContent } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";

const data = [
  {
    city: "Paris",
    cityCode: "PAR",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1740&auto=format&fit=crop",
    country: "France",
    price: 200,
    rating: 4.8,
    reviews: 2847,
    trending: true,
    category: "europe",
  },
  {
    city: "Rome",
    cityCode: "ROM",
    image:
      "https://images.unsplash.com/photo-1531572753322-ad063cecc140?q=80&w=1476&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    country: "Italy",
    price: 180,
    rating: 4.7,
    reviews: 1923,
    trending: false,
    category: "europe",
  },
  {
    city: "Barcelona",
    cityCode: "BCN",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    country: "Spain",
    price: 190,
    rating: 4.6,
    reviews: 1654,
    trending: true,
    category: "europe",
  },
  {
    city: "London",
    cityCode: "LON",
    image:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=1740&auto=format&fit=crop",
    country: "United Kingdom",
    price: 220,
    rating: 4.5,
    reviews: 3201,
    trending: false,
    category: "europe",
  },
  {
    city: "Amsterdam",
    cityCode: "AMS",
    image:
      "https://images.unsplash.com/photo-1459679749680-18eb1eb37418?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    country: "Netherlands",
    price: 170,
    rating: 4.9,
    reviews: 987,
    trending: true,
    category: "europe",
  },
];

const stats = [
  { label: "Destinations", value: "150+", icon: MapPin },
  { label: "Happy Travelers", value: "50K+", icon: Users },
  { label: "Average Rating", value: "4.8", icon: Star },
];

const HomePage: React.FC = () => {
  return (
    <div className="bg-background">
      {/* Form Search */}
      <FlightSearch />

      {/* Hero Banner */}
      <div className="container mx-auto max-w-7xl px-4 mt-12 mb-20">
        <section>
          <HeroBanner />
        </section>
      </div>

      {/* Popular Destinations */}
      <div className="container mx-auto max-w-7xl px-4 mt-12 mb-20">
        <section className="space-y-8">
          {/* Header Section */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Globe className="h-8 w-8 text-primary" />
              <h2 className="text-4xl font-bold ">Popular Destinations</h2>
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover amazing places around the world with our curated
              selection of top destinations
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <stat.icon className="h-5 w-5 text-primary" />
                    <span className="text-2xl font-bold">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Destinations Carousel */}
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={32}
              slidesPerView={1}
              navigation={{
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom",
              }}
              pagination={{
                clickable: true,
                bulletClass:
                  "swiper-pagination-bullet !bg-primary/30 !w-3 !h-3",
                bulletActiveClass:
                  "swiper-pagination-bullet-active !bg-primary",
              }}
              breakpoints={{
                640: { slidesPerView: 1, spaceBetween: 24 },
                768: { slidesPerView: 2, spaceBetween: 28 },
                1024: { slidesPerView: 3, spaceBetween: 32 },
              }}
              className="pb-16 px-2"
            >
              {data.map((destination, idx) => (
                <SwiperSlide key={idx}>
                  <CarouselCard value={destination} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                className="swiper-button-prev-custom rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-background/80 backdrop-blur-sm border-2"
              >
                <ArrowRight className="h-5 w-5 rotate-180" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="swiper-button-next-custom rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-background/80 backdrop-blur-sm border-2"
              >
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
