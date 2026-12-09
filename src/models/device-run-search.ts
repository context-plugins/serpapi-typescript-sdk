import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Device type to emulate. */
export const DeviceRunSearch = {
  Desktop: "desktop",
  Tablet: "tablet",
  Mobile: "mobile",
} as const;
export type DeviceRunSearch = (typeof DeviceRunSearch)[keyof typeof DeviceRunSearch] | (string & {});

export const deviceRunSearchSchema: EnumSchema<DeviceRunSearch> = s.enumOf<DeviceRunSearch>(DeviceRunSearch);
