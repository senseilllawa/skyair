import { useState } from "react";
import { Card, CardContent } from "@/shared/ui/card";
import { Label } from "@/shared/ui/label";
import { Minus, Plus, Search, Users } from "lucide-react";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { Separator } from "@/shared/ui/separator";
import { default as SearchButton } from "@/shared/components/button";
import { HotelSearhBox } from "./components/hotel-search-box";
import { useNavigate } from "react-router";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  hotelSearchSchema,
  type HotelSearchFormData,
} from "@/shared/validations/hotel.scheme";
import { setHotelSearch } from "@/features/hotel-search/hotel-search.slice";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/hooks";

export const HotelSearchForm = () => {
  const dispacth = useAppDispatch();
  const searchData = useAppSelector((state) => state.hotelSearch.value);

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<HotelSearchFormData>({
    resolver: zodResolver(hotelSearchSchema),
    defaultValues: searchData,
  });

  const navigate = useNavigate();

  const [isGuestPopoverOpen, setIsGuestPopoverOpen] = useState(false);

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: "roomQuantity",
  });

  const updateRoomCount = (
    index: number,
    type: "adults" | "children",
    increment: boolean
  ) => {
    const room = fields[index];
    const updated = { ...room };

    if (type === "adults") {
      const newCount = increment
        ? room.adults + 1
        : Math.max(1, room.adults - 1);
      if (newCount <= 8) updated.adults = newCount;
    } else if (type === "children") {
      const newCount = increment
        ? room.children + 1
        : Math.max(0, room.children - 1);
      if (newCount <= 6) {
        updated.children = newCount;
        updated.childrenAges = updated.childrenAges.slice(0, newCount);
        while (updated.childrenAges.length < newCount) {
          updated.childrenAges.push(5);
        }
      }
    }

    update(index, updated);
  };

  const updateChildAge = (
    roomIndex: number,
    childIndex: number,
    age: number
  ) => {
    const room = fields[roomIndex];
    const updatedAges = [...room.childrenAges];
    updatedAges[childIndex] = age;
    update(roomIndex, { ...room, childrenAges: updatedAges });
  };

  const addRoom = () => {
    if (fields.length < 8) {
      append({ adults: 2, children: 0, childrenAges: [] });
    }
  };

  const removeRoom = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  const rooms = watch("roomQuantity");

  const getGuestText = () => {
    const totalAdults = rooms.reduce((s, r) => s + r.adults, 0);
    const totalChildren = rooms.reduce((s, r) => s + r.children, 0);
    const roomCount = rooms.length;

    return `${totalAdults} adult${
      totalAdults !== 1 ? "s" : ""
    }, ${totalChildren} child${
      totalChildren !== 1 ? "ren" : ""
    }, ${roomCount} room${roomCount !== 1 ? "s" : ""}`;
  };

  const getTotalGuests = () => {
    return rooms.reduce((sum, room) => sum + room.adults + room.children, 0);
  };

  const getTotalAdults = () => {
    return rooms.reduce((sum, room) => sum + room.adults, 0);
  };

  const onSubmit = (values: HotelSearchFormData) => {
    if (!values.checkInDate || !values.checkOutDate || !values.keyword) {
      return;
    }

    const params = new URLSearchParams({
      cityCode: values.keyword.iataCode,
      cityName: values.keyword.keyword,
      checkInDate: values.checkInDate,
      checkOutDate: values.checkOutDate,
      roomQuantity: values.roomQuantity.length.toString(),
      adults: getTotalAdults().toString(),
      radius: values.radius.toString(),
    });

    dispacth(setHotelSearch(values));
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <Card className="border-0">
      <CardContent className="p-4 sm:p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Destination</Label>
              <Controller
                control={control}
                name="keyword"
                render={({ field }) => (
                  <HotelSearhBox
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.keyword && (
                <p className="text-red-600 text-sm">Select your destination</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Radius</Label>
              <Input
                type="number"
                defaultValue={5}
                {...register("radius", { valueAsNumber: true })}
              />
              {errors.radius && (
                <p className="text-red-600 text-sm">{errors.radius.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Check-in</Label>
              <Input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                {...register("checkInDate")}
              />
              {errors.checkInDate && (
                <p className="text-red-600 text-sm">
                  {errors.checkInDate.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Check-out</Label>
              <Input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                {...register("checkOutDate")}
              />
              {errors.checkOutDate && (
                <p className="text-red-600 text-sm">
                  {errors.checkOutDate.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Guests & Rooms</Label>
              <Popover
                open={isGuestPopoverOpen}
                onOpenChange={setIsGuestPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="mr-2 h-4 w-4 text-gray-400" />
                    <span className="text-sm truncate">{getGuestText()}</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-96 max-w-full">
                  <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
                    {rooms.map((room, index) => (
                      <div key={index} className="border p-3 rounded space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold">
                            Room {index + 1}
                          </span>
                          {rooms.length > 1 && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeRoom(index)}
                            >
                              Remove
                            </Button>
                          )}
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Adults</span>
                          <div className="flex items-center gap-2">
                            <Button
                              size="icon"
                              onClick={() =>
                                updateRoomCount(index, "adults", false)
                              }
                              disabled={room.adults <= 1}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span>{room.adults}</span>
                            <Button
                              size="icon"
                              onClick={() =>
                                updateRoomCount(index, "adults", true)
                              }
                              disabled={room.adults >= 8}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Children</span>
                          <div className="flex items-center gap-2">
                            <Button
                              size="icon"
                              onClick={() =>
                                updateRoomCount(index, "children", false)
                              }
                              disabled={room.children <= 0}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span>{room.children}</span>
                            <Button
                              size="icon"
                              onClick={() =>
                                updateRoomCount(index, "children", true)
                              }
                              disabled={room.children >= 6}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        {room.children > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {room.childrenAges.map((age, childIdx) => (
                              <select
                                key={childIdx}
                                value={age}
                                onChange={(e) =>
                                  updateChildAge(
                                    index,
                                    childIdx,
                                    parseInt(e.target.value)
                                  )
                                }
                                className="border px-2 py-1 rounded"
                              >
                                {Array.from({ length: 18 }, (_, i) => (
                                  <option key={i} value={i}>
                                    {i} year{i !== 1 ? "s" : ""}
                                  </option>
                                ))}
                              </select>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                    {rooms.length < 8 && (
                      <Button
                        onClick={addRoom}
                        variant="outline"
                        className="w-full"
                      >
                        <Plus className="h-4 w-4 mr-2" /> Add another room
                      </Button>
                    )}
                    <Separator />
                    <p className="text-sm text-gray-500 text-center">
                      {getTotalGuests()} guest(s) in {rooms.length} room(s)
                    </p>
                    <Button
                      className="w-full mt-2"
                      onClick={() => setIsGuestPopoverOpen(false)}
                    >
                      Done
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <SearchButton type="submit">
            <Search className="w-4 h-4" /> Search hotels
          </SearchButton>

          <div className="text-center text-sm text-gray-600">
            {getGuestText()}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
