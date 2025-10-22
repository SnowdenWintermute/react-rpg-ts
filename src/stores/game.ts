import { makeAutoObservable } from "mobx";

export class GameStore {
  // app state
  // testingMode:false,
  // newGame:true,
  // dead:false,
  // menuPage:0,
  // chestOpen:false,
  // itemOnGround: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  // combatLog: "",

  // inCombat:false,
  // treasureRoom:false,
  // stairs:true,
  // timesExplored:0,
  // timesExploredOnCurrentFloor:0,
  // dlvl:1

  //counters
  // actionCounter:0,
  // enemiesDefeated: 0,

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }
}
