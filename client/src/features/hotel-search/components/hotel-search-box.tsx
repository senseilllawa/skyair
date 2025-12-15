import {
  Building2Icon,
  CheckIcon,
  ChevronsUpDownIcon,
  MapPin,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/shared/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { useDebounce } from "use-debounce";
import { useEffect, useState } from "react";
import type { Location } from "@/features/geo/type";
import { useGetLocationsQuery } from "@/features/geo/geo.api";

interface HotelSearchBoxProps {
  value: { keyword: string; iataCode: string } | null;
  onChange: (value: { keyword: string; iataCode: string } | null) => void;
}

export function HotelSearhBox({ value, onChange }: HotelSearchBoxProps) {
  const [inputValue, setInputValue] = useState("");
  const [debouncedInput] = useDebounce(inputValue, 100);
  const { data } = useGetLocationsQuery(
    { keyword: debouncedInput, subType: "CITY" },
    { skip: !debouncedInput }
  );

  const [suggestions, setSuggestions] = useState<Location[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setSuggestions(data?.data || []);
  }, [data]);

  useEffect(() => {
    if (open) {
      setInputValue(value?.keyword ?? "");
    }
  }, [open, value]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between overflow-hidden text-ellipsis whitespace-nowrap text-left"
        >
          <div className="flex gap-2 items-center overflow-hidden">
            <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
            <span className="truncate">
              {value?.keyword || "Where are you going? (City, hotel, landmark)"}
            </span>
          </div>
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50 hidden sm:block" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] max-w-full sm:max-w-[400px] p-0">
        <Command>
          <CommandInput
            placeholder="Search city or hotel..."
            value={inputValue}
            onValueChange={(text) => {
              setInputValue(text);
              if (!open) setOpen(true);
            }}
          />
          <CommandList>
            {suggestions.length === 0 && (
              <CommandEmpty>No results found.</CommandEmpty>
            )}
            <CommandGroup>
              {suggestions.map((item, index) => {
                const isSelected = value?.iataCode === item.iataCode;
                const isCity = item.subType === "CITY";

                return (
                  <CommandItem
                    key={index}
                    value={item.name}
                    onSelect={() => {
                      onChange(
                        isSelected
                          ? null
                          : { keyword: item.name, iataCode: item.iataCode }
                      );
                      setOpen(false);
                    }}
                    className={cn(
                      "flex items-start gap-3",
                      isSelected && "bg-muted rounded-sm"
                    )}
                  >
                    <div className="mt-0.5 text-muted-foreground">
                      {isCity ? (
                        <Building2Icon className="h-4 w-4" />
                      ) : (
                        <MapPin className="h-4 w-4" />
                      )}
                    </div>

                    <div className="flex flex-col">
                      <span className="font-medium truncate">
                        {item.name} ({item.iataCode})
                      </span>
                      <span className="text-sm text-muted-foreground truncate">
                        {item.address.cityName} · {item.address.countryName}
                      </span>
                    </div>

                    <CheckIcon
                      className={cn(
                        "ml-auto h-4 w-4 text-primary",
                        isSelected ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
