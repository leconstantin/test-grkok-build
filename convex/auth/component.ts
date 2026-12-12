import { createClient } from "@convex-dev/better-auth";
import { components } from "../_generated/api";
import type { DataModel } from "../_generated/dataModel";

// The component client has methods needed for integrating Convex with Better Auth,
// as well as helper methods for general use.
export const authComponent = createClient<DataModel>(components.betterAuth);
