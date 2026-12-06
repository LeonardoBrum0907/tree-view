import type { Asset } from "./asset.type"

export interface Component extends Asset {
   sensorId: string
   sensorType: 'energy' | 'vibration' 
   status: 'operating' | 'alert' 
   gatewayId: string
   isComponent: boolean
}