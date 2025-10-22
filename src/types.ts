export enum CombatantClass {
  Warrior,
  Rogue,
  Mage,
}

export const COMBATANT_CLASS_NAME_STRINGS: Record<CombatantClass, string> = {
  [CombatantClass.Warrior]: "Warrior",
  [CombatantClass.Rogue]: "Rogue",
  [CombatantClass.Mage]: "Mage",
};

export enum EnemySpecies {
  RedSlime,
  GreenSlime,
  BlueSlime,
}

export const ENEMY_NAME_STRINGS: Record<EnemySpecies, string> = {
  [EnemySpecies.RedSlime]: "Red Slime",
  [EnemySpecies.GreenSlime]: "Green Slime",
  [EnemySpecies.BlueSlime]: "Blue Slime",
};

export enum EquipmentType {
  Body,
  Head,
  Left,
  Right,
  Ring,
}
