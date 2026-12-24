import type { UseId } from "../content";

/** Lift types listed in the LIFT_USES summaries, grouped for the options and product views. */
export const MATCHING_LIFT_TYPES: Record<UseId, string[]> = {
  homes: [
    "Single-phase lifts",
    "Hydraulic lifts",
    "Automatic lifts",
    "Glass lifts",
    "Outdoor lifts",
  ],
  passenger: [
    "Stainless steel passenger lifts",
    "Hydraulic passenger lifts",
    "Automatic passenger lifts",
    "Traction passenger lifts",
    "Machine-room-less (MRL) passenger lifts",
  ],
  commercial: [
    "Passenger lifts for hotels",
    "Passenger lifts for offices",
    "Passenger lifts for malls",
    "Passenger lifts for showrooms",
    "Glass options",
    "Stainless steel options",
  ],
  hospitals: ["Hospital passenger lifts"],
  panoramic: ["Glass capsule passenger lifts", "Hydraulic capsule passenger lifts"],
  industrial: ["Industrial lifts", "Hydraulic goods lifts", "Goods elevators"],
  combined: ["Combined goods and passenger lifts"],
  dumbwaiters: ["Stainless steel dumbwaiter"],
  platforms: [
    "Hydraulic platform lift",
    "Centre-opening stainless steel doors",
    "Telescopic side-opening doors",
  ],
};
