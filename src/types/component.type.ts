import type { Asset } from "./asset.type"

export interface Component extends Asset {
   sensorId: string
   sensorType: string
   status: string
   gatewayId: string
}