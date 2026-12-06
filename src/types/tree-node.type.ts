export type TreeNode =
   | { kind: 'location'; id: string; name: string; children: TreeNode[] }
   | { kind: 'asset'; id: string; name: string; children: TreeNode[] }
   | { kind: 'component'; id: string; name: string; sensorType: 'energy' | 'vibration'; status: 'operating' | 'alert' }