import {
  COMBATANT_CLASS_IMAGES,
  ENEMY_IMAGES,
  EQUIPMENT_IMAGES,
} from "../../asset-paths";
import { CombatantClass, EnemySpecies, EquipmentType } from "../../types";
import { iterateNumericEnum } from "../../utils";
import { HotkeyButton } from "../atoms/HotkeyButton";

interface Props {
  handleClickPatchNotes: () => void;
}

export default function SplashScreen(props: Props) {
  return (
    <>
      <div id="welcomeTitle">
        <h3>
          React RPG{" "}
          <HotkeyButton onClick={props.handleClickPatchNotes}>
            v 1.12
          </HotkeyButton>
        </h3>
      </div>
      <div id="welcomeSubTitle">Welcome to the dungeon.</div>
      <div id="chooseAClass">Choose a class</div>
      <div id="chooseAClassPics">
        {iterateNumericEnum(CombatantClass).map((combatantClass) => (
          <img src={COMBATANT_CLASS_IMAGES[combatantClass]} />
        ))}
      </div>
      <div id="defeatEnemies">Defeat enemies</div>
      <div id="defeatEnemiesPics">
        {iterateNumericEnum(EnemySpecies).map((species) => (
          <img src={ENEMY_IMAGES[species]} />
        ))}
      </div>
      <div id="collectLoot">Collect Loot</div>
      <div id="collectLootPics">
        <img src={EQUIPMENT_IMAGES[EquipmentType.Head]} />
        <img src={EQUIPMENT_IMAGES[EquipmentType.Body]} />
        <img src={EQUIPMENT_IMAGES[EquipmentType.Ring]} />
      </div>
      <div id="reachLevel10">Reach level 10 to win!</div>
      <div id="signature">Created with React.js by Mike Silverman</div>
    </>
  );
}
