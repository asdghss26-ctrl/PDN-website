import { LIFT_TYPES, type LiftType } from "../content";

export interface Plan {
  type: LiftType["id"];
  size: number;
  floors: number;
}

export const START: Plan = { type: "people", size: 2, floors: 6 };

/** Bottom to top without stopping: cruise time plus the time lost speeding up and slowing down. */
function rideSeconds(travel: number, speed: number) {
  const accel = speed >= 1 ? 0.6 : 0.3;
  return Math.round(travel / 1000 / speed + speed / accel + 0.6);
}

export function resolvePlan(plan: Plan) {
  const type = LIFT_TYPES.find((t) => t.id === plan.type) ?? LIFT_TYPES[0];
  const size = type.sizes[Math.min(plan.size, type.sizes.length - 1)];
  const duty = type.duty.find((d) => plan.floors <= d.floors) ?? type.duty[type.duty.length - 1];
  const travel = (plan.floors - 1) * type.floorHeight;
  const title =
    type.id === "goods" ? `${size.kg} kg ${type.product}` : `${size.persons}-person ${type.product}`;
  return { type, size, duty, travel, title, seconds: rideSeconds(travel, duty.speed) };
}

/** Plain-text summary for the quote email and clipboard copy. */
export function planText(plan: Plan) {
  const { size, duty, travel, title } = resolvePlan(plan);
  return [
    `${title[0].toUpperCase() + title.slice(1)} (${plan.floors} stops, G+${plan.floors - 1})`,
    `Rated load: ${size.kg} kg · Speed: ${duty.speed.toFixed(2)} m/s`,
    `Car inside: ${size.car[0]} × ${size.car[1]} mm · Door: ${size.door} mm`,
    `Shaft inside: ${size.shaft[0]} × ${size.shaft[1]} mm`,
    `Pit: ${duty.pit} mm · Headroom: ${duty.headroom} mm · Travel: ${(travel / 1000).toFixed(1)} m`,
  ].join("\n");
}
