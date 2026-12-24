export type AvailabilitySlot = {
  id: string;
  start_at: string;
  end_at: string;
};

export type AdminAvailabilitySlot =
  AvailabilitySlot & {
    is_available: boolean;
    booking_status: string | null;
  };

export type AvailabilityInput = {
  dates: string[];
  startTime: string;
  endTime: string;
  duration: number;
};