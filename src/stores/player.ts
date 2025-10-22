import { makeAutoObservable } from "mobx";

export class PlayerCharacter {
  // playerClass:"",
  // stats: {lvl: 1, hp: 0, maxHp: 0, mp: 0, maxMp: 0, baseDmg: 0,tDmg: 0},
  // skills: {freePoints:1,armorBreak:0,stun:0,spikedArmor:0,arrow:0,manaLeak:0,flee:0,heatLance:0,eatShard:0,weaken:0},
  // armorSpikes:0,
  // poisonCounter:0,
  // arrowsFired:0,

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }
}
