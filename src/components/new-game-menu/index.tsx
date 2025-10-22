import { useState } from "react";

// import ClickSound from "../sounds/mouseClick.wav";
import { iterateNumericEnum } from "../../utils";
import { COMBATANT_CLASS_NAME_STRINGS, CombatantClass } from "../../types";
import { HotkeyButton } from "../atoms/HotkeyButton";
import SplashScreen from "./splash-screen";
import PatchNotes from "./patch-notes";
import CombatantClassStartScreenInformation from "./combatant-class-start-screen-information";

//handleClick = function(buttonName){
//  const clickSound = new Audio();
//  clickSound.src = ClickSound
//  clickSound.play();
//  switch(true){
//    case buttonName === "Warrior":
//      //Change screens in char selection
//      this.setState({warScreen:true})
//      this.setState({rogueScreen:false})
//      this.setState({mageScreen:false})
//      this.setState({startScreen:false})
//      this.setState({patchScreen:false})
//      //send class selection to main state
//      this.props.getClass("war")
//      //Set starting gear to warrior
//      this.props.setStartingGear("Warrior")
//      break
//    case buttonName === "Rogue":
//      this.setState({warScreen:false})
//      this.setState({rogueScreen:true})
//      this.setState({mageScreen:false})
//      this.setState({startScreen:false})
//      this.setState({patchScreen:false})
//      this.props.getClass("rogue")
//      this.props.setStartingGear("Rogue")
//      break
//    case buttonName === "Mage":
//      this.setState({warScreen:false})
//      this.setState({rogueScreen:false})
//      this.setState({mageScreen:true})
//      this.setState({startScreen:false})
//      this.setState({patchScreen:false})
//      this.props.setStartingGear("Mage")
//      this.props.getClass("mage")
//      break
//      case buttonName === "Welcome":
//        this.setState({warScreen:false})
//        this.setState({rogueScreen:false})
//        this.setState({mageScreen:false})
//        this.setState({startScreen:true})
//        this.setState({patchScreen:false})
//        break
//      case buttonName === "v 1.12":
//      this.setState({warScreen:false})
//      this.setState({rogueScreen:false})
//      this.setState({mageScreen:false})
//      this.setState({startScreen:false})
//      this.setState({patchScreen:true})
//    default:
//    //nothing
//  }
//}
//

enum NewGameMenuType {
  PatchNotes,
  SplashScreen,
  ViewingClassInformation,
}

export default function NewGameMenu() {
  const [selectedClassOption, setSelectedClassOption] =
    useState<CombatantClass | null>(null);
  const [menuType, setMenuType] = useState<NewGameMenuType>(
    NewGameMenuType.SplashScreen
  );

  function selectCombatantClass(combatantClass: CombatantClass) {
    setSelectedClassOption(combatantClass);
    setViewingMenuType(NewGameMenuType.ViewingClassInformation);
  }

  function setViewingMenuType(menuType: NewGameMenuType) {
    setMenuType(menuType);
  }

  function getCurrentMenu() {
    switch (menuType) {
      case NewGameMenuType.SplashScreen:
        return (
          <SplashScreen
            handleClickPatchNotes={() => {
              setViewingMenuType(NewGameMenuType.PatchNotes);
            }}
          />
        );
      case NewGameMenuType.PatchNotes:
        return <PatchNotes />;
      case NewGameMenuType.ViewingClassInformation:
        if (selectedClassOption === null) return <div>no class selected?!</div>;
        return (
          <CombatantClassStartScreenInformation
            combatantClass={selectedClassOption}
          />
        );
    }
  }

  return (
    <section className="grid-container">
      <div className="menuBox" id="classButtons">
        {
          // <Button name="Welcome" key="startScreenButton" handleClick={this.handleClick} />
        }
        <HotkeyButton
          onClick={() => setViewingMenuType(NewGameMenuType.SplashScreen)}
        >
          Welcome
        </HotkeyButton>
        {iterateNumericEnum(CombatantClass).map((combatantClass) => (
          <HotkeyButton onClick={() => selectCombatantClass(combatantClass)}>
            {COMBATANT_CLASS_NAME_STRINGS[combatantClass]}
          </HotkeyButton>
        ))}
      </div>

      <div className="menuBox" id="classDescriptions">
        <div className="startScreenGrid">{getCurrentMenu()}</div>
      </div>
    </section>
  );
}
