import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Response format. */
export const OutputRunSearch = {
  Json: "json",
  Html: "html",
} as const;
export type OutputRunSearch = (typeof OutputRunSearch)[keyof typeof OutputRunSearch] | (string & {});

export const outputRunSearchSchema: EnumSchema<OutputRunSearch> = s.enumOf<OutputRunSearch>(OutputRunSearch);
