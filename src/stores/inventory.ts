import { makeAutoObservable } from "mobx";

export class Inventory {
  // equipmentStats: {dmg:0,def:0,str:0,dex:0,int:0},
  // inventory: {
  //   mainHand: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  //   offHand: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  //   head: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  //   body: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  //   ring: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  //   inv1: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  //   inv2: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  //   inv3: {type:"",dmg: 0, def: 0, str: 0, dex: 0, int: 0},
  //   autoInjectors:1,
  //   shards:0

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }
}
