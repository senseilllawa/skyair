import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/shared/ui/dialog";

// import { useGetSeatMapQuery } from "@/app/api/flightApi";

interface SeatSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  flightId: string;
  segmentId?: string;
  onSelectSeat: (seatNumber: string) => void;
  selectedSeat: string | null;
  selectedCabin?: "ECONOMY" | "BUSINESS" | "FIRST";
}

const seats = [
  ...[5, 6, 7, 8, 9, 10].flatMap((row) =>
    ["A", "B", "C", "D", "E", "F"].map((letter) => ({
      number: `${row}${letter}`,
      class: "ECONOMY",
      price: Math.random() > 0.6 ? 20 : 0,
      taken: Math.random() > 0.85,
    }))
  ),
  ...[3, 4].flatMap((row) =>
    ["A", "B", "C", "D"].map((letter) => ({
      number: `${row}${letter}`,
      class: "BUSINESS",
      price: Math.random() > 0.4 ? 40 : 0,
      taken: Math.random() > 0.8,
    }))
  ),
  ...[1, 2].flatMap((row) =>
    ["A", "B"].map((letter) => ({
      number: `${row}${letter}`,
      class: "FIRST",
      price: 60,
      taken: Math.random() > 0.5,
    }))
  ),
];

export const SeatSelectionModal: React.FC<SeatSelectionModalProps> = ({
  isOpen,
  onClose,
  flightId,
  onSelectSeat,
  selectedSeat,
  selectedCabin = "ECONOMY",
}) => {
  const handleSeatClick = (seatNumber: string) => {
    onSelectSeat(seatNumber);
    onClose();
  };

  const filteredSeats = seats.filter((seat) => seat.class === selectedCabin);

  const rows = filteredSeats.reduce(
    (acc: Record<number, typeof filteredSeats>, seat) => {
      const row = parseInt(seat.number);
      if (!acc[row]) acc[row] = [];
      acc[row].push(seat);
      return acc;
    },
    {}
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Select Seat for Flight {flightId}</DialogTitle>
          <DialogDescription>
            Choose your preferred seat inside the aircraft layout (
            {selectedCabin.toLowerCase()} class).
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 p-4 bg-sky-50 rounded-2xl border shadow-inner relative">
          <div className="flex justify-center mb-4">
            <div className="w-48 h-6 bg-gray-400 rounded-t-xl text-xs text-white flex items-center justify-center">
              Cockpit
            </div>
          </div>

          <div className="flex flex-col gap-3 items-center">
            {Object.entries(rows).map(([row, seatsInRow]) => (
              <div key={row} className="flex gap-8 items-center">
                <div className="flex gap-2">
                  {seatsInRow
                    .filter(
                      (s) =>
                        s.number.endsWith("A") ||
                        s.number.endsWith("B") ||
                        s.number.endsWith("C")
                    )
                    .map((seat) => {
                      const isSelected = selectedSeat === seat.number;
                      const isTaken = seat.taken;
                      const isFree = seat.price === 0;
                      return (
                        <div
                          key={seat.number}
                          className={`w-10 h-10 rounded-md text-xs font-medium flex items-center justify-center border relative
                            ${
                              isTaken
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : isSelected
                                ? "bg-purple-600 text-white border-purple-700"
                                : isFree
                                ? "bg-green-100 text-green-900 border-green-400 hover:bg-green-200 cursor-pointer"
                                : "bg-yellow-100 text-yellow-900 border-yellow-400 hover:bg-yellow-200 cursor-pointer"
                            }
                          `}
                          onClick={() =>
                            !isTaken && handleSeatClick(seat.number)
                          }
                        >
                          <svg
                            className="w-4 h-4 mr-1"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M4 6h16v2H4zm2 4h12v10H6z" />
                          </svg>
                          {seat.number}

                          {seat.price > 0 && !isTaken && (
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-1 text-xs bg-black text-white rounded shadow">
                              ${seat.price}
                            </span>
                          )}
                        </div>
                      );
                    })}
                </div>

                <div className="w-6"></div>

                <div className="flex gap-2">
                  {seatsInRow
                    .filter(
                      (s) =>
                        s.number.endsWith("D") ||
                        s.number.endsWith("E") ||
                        s.number.endsWith("F")
                    )
                    .map((seat) => {
                      const isSelected = selectedSeat === seat.number;
                      const isTaken = seat.taken;
                      const isFree = seat.price === 0;
                      return (
                        <div
                          key={seat.number}
                          className={`w-10 h-10 rounded-md text-xs font-medium flex items-center justify-center border relative
                            ${
                              isTaken
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : isSelected
                                ? "bg-purple-600 text-white border-purple-700"
                                : isFree
                                ? "bg-green-100 text-green-900 border-green-400 hover:bg-green-200 cursor-pointer"
                                : "bg-yellow-100 text-yellow-900 border-yellow-400 hover:bg-yellow-200 cursor-pointer"
                            }
                          `}
                          onClick={() =>
                            !isTaken && handleSeatClick(seat.number)
                          }
                        >
                          \
                          <svg
                            className="w-4 h-4 mr-1"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M4 6h16v2H4zm2 4h12v10H6z" />
                          </svg>
                          {seat.number}
                          {seat.price > 0 && !isTaken && (
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-1 text-xs bg-black text-white rounded shadow">
                              ${seat.price}
                            </span>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-6">
            <div className="w-32 h-2 bg-gray-400 rounded-b-lg"></div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-green-200 border border-green-400"></div>{" "}
            Free
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-yellow-200 border border-yellow-400"></div>{" "}
            Paid
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-purple-600"></div> Selected
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-gray-300"></div> Taken
          </div>
        </div>

        {/* --- Закомментировано: логіка з API Amadeus для майбутньої активації --- */}
        {/*
        const { data: seatMapData, error, isLoading, isError } = useGetSeatMapQuery(
          { flightId, segmentId },
          { skip: !isOpen || !flightId }
        );

        React.useEffect(() => {
          console.log("SeatSelectionModal - isLoading:", isLoading);
          console.log("SeatSelectionModal - isError:", isError);
          console.log("SeatSelectionModal - error:", error);
          console.log("SeatSelectionModal - data:", seatMapData);
        }, [isLoading, isError, error, seatMapData]);

        {isLoading && <p>Loading...</p>}
        {isError && <p>Error loading seat map</p>}
        {seatMapData && seatMapData.decks.map(...)}
        */}
      </DialogContent>
    </Dialog>
  );
};
