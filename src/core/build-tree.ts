import type { Asset } from "../types/asset.type";
import type { Component } from "../types/component.type";
import type { Location } from "../types/location.type";
import type { TreeNode } from "../types/tree-node.type";

export function isComponent(item: Asset | Component): item is Component {
   return 'sensorType' in item && item.sensorType != null
}

export function buildTree(_locations: Location[], _assets: Asset[]): TreeNode[] {
   return []
}