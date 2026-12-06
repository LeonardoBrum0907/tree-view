import type { Asset } from "../types/asset.type";
import type { Component } from "../types/component.type";
import type { Location } from "../types/location.type";

type TreeNode =
   | { kind: 'location'; id: string; name: string; children: TreeNode[] }
   | { kind: 'asset'; id: string; name: string; children: TreeNode[] }
   | { kind: 'component'; id: string; name: string; sensorType: 'energy' | 'vibration'; status: 'operating' | 'alert' }

export function isComponent(item: Asset | Component): item is Component {
   return 'sensorType' in item && item.sensorType != null
}

export function buildTree(locations: Location[], assets: Asset[]): TreeNode[] {
   return []
}