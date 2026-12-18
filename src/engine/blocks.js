// Block / item registry. id 0 = air.
// Items (placeable: false) share the same id space and live in inventory.
export const BLOCK = {
  AIR: 0, GRASS: 1, DIRT: 2, STONE: 3, WOOD: 4, LEAVES: 5,
  PLANKS: 6, SAND: 7, WATER: 8, BEDROCK: 9, CRAFTING_TABLE: 10,
  // items
  WOOD_SWORD: 11, STONE_SWORD: 12, WOOD_PICKAXE: 13, STONE_PICKAXE: 14, STICK: 15
};

// Per-id data. Faces order: [+x, -x, +y, -y, +z, -z]
// Items have placeable=false, faces=null and may carry damage/tool/iconName.
export const BLOCKS = {
  [BLOCK.AIR]:    { id: 0, name: 'air',    solid: false, transparent: true,  placeable: false, breakTime: 0,   faces: null },
  [BLOCK.GRASS]:  { id: 1, name: 'grass',  solid: true,  transparent: false, placeable: true,  breakTime: 0.5, faces: ['grass_side','grass_side','grass_top','dirt','grass_side','grass_side'] },
  [BLOCK.DIRT]:   { id: 2, name: 'dirt',   solid: true,  transparent: false, placeable: true,  breakTime: 0.4, faces: ['dirt','dirt','dirt','dirt','dirt','dirt'] },
  [BLOCK.STONE]:  { id: 3, name: 'stone',  solid: true,  transparent: false, placeable: true,  breakTime: 1.5, faces: ['stone','stone','stone','stone','stone','stone'] },
  [BLOCK.WOOD]:   { id: 4, name: 'wood',   solid: true,  transparent: false, placeable: true,  breakTime: 1.0, faces: ['wood_side','wood_side','wood_top','wood_top','wood_side','wood_side'] },
  [BLOCK.LEAVES]: { id: 5, name: 'leaves', solid: true,  transparent: true,  placeable: true,  breakTime: 0.2, faces: ['leaves','leaves','leaves','leaves','leaves','leaves'] },
  [BLOCK.PLANKS]: { id: 6, name: 'planks', solid: true,  transparent: false, placeable: true,  breakTime: 0.8, faces: ['planks','planks','planks','planks','planks','planks'] },
  [BLOCK.SAND]:   { id: 7, name: 'sand',   solid: true,  transparent: false, placeable: true,  breakTime: 0.4, faces: ['sand','sand','sand','sand','sand','sand'] },
  [BLOCK.WATER]:  { id: 8, name: 'water',  solid: false, transparent: true,  placeable: false, breakTime: 0,   faces: ['water','water','water','water','water','water'] },
  [BLOCK.BEDROCK]:{ id: 9, name: 'bedrock',solid: true,  transparent: false, placeable: false, breakTime: 9999,faces: ['bedrock','bedrock','bedrock','bedrock','bedrock','bedrock'] },
  [BLOCK.CRAFTING_TABLE]: { id: 10, name: 'crafting_table', solid: true, transparent: false, placeable: true, breakTime: 1.0, faces: ['ct_side','ct_side','ct_top','planks','ct_side','ct_side'] },

  [BLOCK.STICK]:        { id: 15, name: 'stick',         solid: false, transparent: true, placeable: false, breakTime: 0, faces: null, iconName: 'stick',         tool: null,       damage: 1, blockDamage: 1, tier: 0 },
  [BLOCK.WOOD_SWORD]:   { id: 11, name: 'wood_sword',    solid: false, transparent: true, placeable: false, breakTime: 0, faces: null, iconName: 'wood_sword',    tool: 'sword',    damage: 4, blockDamage: 1, tier: 1, durability: 60 },
  [BLOCK.STONE_SWORD]:  { id: 12, name: 'stone_sword',   solid: false, transparent: true, placeable: false, breakTime: 0, faces: null, iconName: 'stone_sword',   tool: 'sword',    damage: 6, blockDamage: 1, tier: 2, durability: 130 },
  [BLOCK.WOOD_PICKAXE]: { id: 13, name: 'wood_pickaxe',  solid: false, transparent: true, placeable: false, breakTime: 0, faces: null, iconName: 'wood_pickaxe',  tool: 'pickaxe',  damage: 2, blockDamage: 2, tier: 1, durability: 60 },
  [BLOCK.STONE_PICKAXE]:{ id: 14, name: 'stone_pickaxe', solid: false, transparent: true, placeable: false, breakTime: 0, faces: null, iconName: 'stone_pickaxe', tool: 'pickaxe',  damage: 3, blockDamage: 4, tier: 2, durability: 130 }
};

export function isSolid(id)       { return BLOCKS[id]?.solid ?? false; }
export function isTransparent(id) { return BLOCKS[id]?.transparent ?? true; }
export function isPlaceable(id)   { return BLOCKS[id]?.placeable ?? false; }
export function blockData(id)     { return BLOCKS[id]; }
