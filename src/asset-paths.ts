import { CombatantClass, EnemySpecies, EquipmentType } from "./types";

export const COMBATANT_CLASS_IMAGES: Record<CombatantClass, string> = {
  [CombatantClass.Warrior]: "./charPics/warrior.png",
  [CombatantClass.Rogue]: "./charPics/rogue.png",
  [CombatantClass.Mage]: "./charPics/mage.png",
};

export const ENEMY_IMAGES: Record<EnemySpecies, string> = {
  [EnemySpecies.RedSlime]: "./enemyPics/redSlime.png",
  [EnemySpecies.GreenSlime]: "./enemyPics/greenSlime.png",
  [EnemySpecies.BlueSlime]: "./enemyPics/blueSlime.png",
};

export const EQUIPMENT_IMAGES: Record<EquipmentType, string> = {
  [EquipmentType.Body]: "./eqMenuPics/Body.png",
  [EquipmentType.Head]: "./eqMenuPics/Head.png",
  [EquipmentType.Left]: "./eqMenuPics/Left.png",
  [EquipmentType.Right]: "./eqMenuPics/Right.png",
  [EquipmentType.Ring]: "./eqMenuPics/Ring.png",
};
