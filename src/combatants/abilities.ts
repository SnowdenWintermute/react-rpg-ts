import { CombatantClass } from "../types";

export interface CombatantClassAbility {
  name: string;
  description: string;
}

export interface CombatantClassStartScreenInfo {
  generalDescription: string;
  moves: CombatantClassAbility[];
  passiveSkill: CombatantClassAbility;
}

export const COMBATANT_CLASS_START_SCREEN_INFOS: Record<
  CombatantClass,
  CombatantClassStartScreenInfo
> = {
  [CombatantClass.Warrior]: {
    generalDescription:
      "Warriors rely on their strength (STR) to win battles. They regenerate HP naturally.",
    moves: [
      {
        name: "Armor Break",
        description:
          "Cost: 2 MP. Deals normal damage and destroys enemy armor equal to a fraction of your STR. Leveling up increases fraction (1/3,2/3,3/3).",
      },
      {
        name: "Stun",
        description:
          "Cost: 2 MP. Deals normal damage and attempts to stun the enemy. Stun chance is based on enemy level and skill level",
      },
      {
        name: "Armor Break",
        description:
          "Cost: 2 MP. Deals normal damage and destroys enemy armor equal to a fraction of your STR. Leveling up increases fraction (1/3,2/3,3/3).",
      },
    ],
    passiveSkill: {
      name: "Regeneration",
      description:
        "HP regenerates after each turn of combat and each room explored. The amount regenerated is based on your level.",
    },
  },
  [CombatantClass.Rogue]: {
    generalDescription:
      "Rogues use their dexterity (dex) to penetrate armor. They can pick the locks on treasure chests.",
    moves: [
      {
        name: "Arrow",
        description:
          "Cost: 1 shard per arrow. Shoot an arrow at the enemy that deals normal damage. The enemy can not retaliate. Level up increases the number of arrows you can shoot per battle.",
      },
      {
        name: "Mana Leak",
        description:
          "Cost: 4/3/2 MP. Destroy enemy MP equal to a fraction of your DEX, then deal normal damage. Leveling up increases fraction (1/3,2/3,3/3).",
      },
      {
        name: "Flee",
        description:
          "Cost: 4/3/2 MP. Escapes the battle. Leveling up decreases MP cost.",
      },
    ],
    passiveSkill: {
      name: "Lockpick",
      description:
        "Use a shard instead of an autoinjector to pick the lock of a chest.",
    },
  },
  [CombatantClass.Mage]: {
    generalDescription:
      "Mages use their intelligence (INT) to weaken their enemies or burst them down. Mages have a naturally regenerating mana shield.",
    moves: [
      {
        name: "Heat Lance",
        description:
          "Cost: 3/6/9 MP. Burn an enemy for normal damage plus a fraction of your INT. Leveling up increases fraction (1/3,2/3,3/3).",
      },
      {
        name: "Eat Shard",
        description:
          "Cost: 1 shard. Eat a shard to regain HP and MP. Leveling up increases amount gained (2/4/6).",
      },
      {
        name: "Weaken",
        description:
          "Cost: 3/6/9 MP. Curse your enemy, weakening their attack by a fraction of your INT + skill level. Leveling up increases fraction (1/3,2/3,3/3).",
      },
    ],
    passiveSkill: {
      name: "Mana Shield",
      description:
        "Damage must first deplete your MP before it can reach your HP. MP refreshes after each turn of combat and each room explored. The amount refreshed is based on your level.",
    },
  },
};
