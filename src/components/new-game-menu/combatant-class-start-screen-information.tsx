import { COMBATANT_CLASS_START_SCREEN_INFOS } from "../../combatants/abilities";
import { COMBATANT_CLASS_NAME_STRINGS, CombatantClass } from "../../types";
import { HotkeyButton } from "../atoms/HotkeyButton";

interface Props {
  combatantClass: CombatantClass;
}

export default function CombatantClassStartScreenInformation(props: Props) {
  const description = COMBATANT_CLASS_START_SCREEN_INFOS[props.combatantClass];
  return (
    <>
      <div className="className">
        <h3>{COMBATANT_CLASS_NAME_STRINGS[props.combatantClass]}</h3>
      </div>
      <div className="classInfo">{description.generalDescription}</div>
      {description.moves.map((move, i) => (
        <>
          <div className={`move${i + 1}Name`}>{move.name}</div>
          <div className={`move${i + 1}Description`}>{move.description}</div>
        </>
      ))}
      <div className="passiveName">{description.passiveSkill.name}</div>
      <div className="passiveDescription">
        {description.passiveSkill.description}
      </div>
      <div className="startButtonHolder">
        <HotkeyButton key="mage" onClick={() => {}}>
          Start
        </HotkeyButton>
      </div>
    </>
  );
}
