import type { Asset } from "./asset.type";

export type Location = Omit<Asset, 'locationId'>