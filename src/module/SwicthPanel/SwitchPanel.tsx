import { useState } from 'react';
import './SwitchPanel.css';
import { playSound } from '../../utils/sounds';

type Props = {
  switches: string[];
  onSwitchToggle: (switchName: string) => void;
  switchStates: { [key: string]: boolean };
};

function SwitchPanel({ switches, onSwitchToggle, switchStates }: Props) {
  const [switch1_IsOn, setSwitch1_IsOn] = useState(false);
  const [switch2_IsOn, setSwitch2_IsOn] = useState(false);

  const IsOn = (name: string) => {
    if (name === "SW1") {
      setSwitch1_IsOn(prev => !prev);
      onSwitchToggle("switch_button1");

      playSound(switch1_IsOn ? "switch1" : "switch2");
    }

    if (name === "SW2") {
      setSwitch2_IsOn(prev => !prev);
      onSwitchToggle("switch_button2");

      playSound(switch2_IsOn ? "switch1" : "switch2");
    }
  };

  return (
    <>
      <div className="switch-container">
        <div className={`bg-switch ${switch1_IsOn ? "on-switch1" : "off-switch1"}`}>
          <div
            className={`myswitch ${switch1_IsOn ? "on-switch1" : ""}`}
            onClick={() => IsOn('SW1')}
          />
        </div>
        <div className="box-status">
          <div className={`status ${switch1_IsOn ? "on-switch1" : "off-switch2"}`} />
        </div>
      </div>

      <div className="switch-container">
        <div className={`bg-switch ${switch2_IsOn ? "on-switch2" : "off-switch2"}`}>
          <div
            className={`myswitch ${switch2_IsOn ? "on-switch2" : ""}`}
            onClick={() => IsOn('SW2')}
          />
        </div>
        <div className="box-status">
          <div className={`status ${switch2_IsOn ? "on-switch2" : "off-switch2"}`} />
        </div>
      </div>
    </>
  );
}

export default SwitchPanel;
