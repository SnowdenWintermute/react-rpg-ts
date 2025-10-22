import { makeAutoObservable } from "mobx";

export class Battle {
  // battle

  //enemy
  // enemyStats: {hp:0, maxHp: 0, mp: 0, maxMp: 0, baseDmg:0,def:0,difficulty:0, dex:0},
  // enemyType: {},
  // enemyMove: "Defense Matrix",
  // enemyStunned: false,

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }
}
