import { useState, useEffect, useRef } from "react";
import { getInstructionsForCode, Instruction } from "../../logic/Instruction";
import "./Bomb.css";
import { generateCode, generateSerialNumber } from "../../utils/generate";
import {
  checkSerialCondition,
  checkTimeCondition,
} from "../../logic/Condition";
import Switch from "../SwicthPanel/SwitchPanel";
import Fuse from "../Fuse/FusePanel";
import Button from "../button/Button";
import ElectronicPanel from "../ElectronicPanel/ElectronicPanel";
import NumPad from "../NumPad/Numpad";
import Battery from "../Battery/Battery";
import Timer from "../Timer/Timer";
import Wires from "../Wire/Wires";
import GenCode from "../GenCode/GenCode";
import Menu from "../Menu/menu";
import { playSound } from "../../utils/sounds";

type Props = {
  onDefuse: () => void;
  onExplode: () => void;
};

function Bomb({ onDefuse, onExplode }: Props) {
  // const [code, setCode] = useState(25);
  const [code, setCode] = useState(() => generateCode());

  const [serialNumber] = useState<string>(generateSerialNumber());
  const [previousCodes, setPreviousCodes] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(360000);
  const [currentStep, setCurrentStep] = useState(0);
  const [failure, setFailure] = useState(0);
  const [success, setSuccess] = useState(0);
  const [startTime, setStartTime] = useState<number>(360000);

  const buttonActionRef = useRef<"press" | "hold" | null>(null);
  const explodedRef = useRef(false);

  const maxSuccess = 5;
  const maxFailure = 3;

  const wires = ["red", "blue", "green", "yellow", "pink"];
  const fuses = ["fuse1", "fuse2", "fuse3", "fuse4"];

  const eComps = [
    "com_transistor_brown",
    "com_transistor_black",
    "com_transistor_blue",
    "com_resistor1",
    "com_resistor2",
    "com_capacitor1",
    "com_capacitor2",
    "com_capacitor3",
    "chip-big",
    "chip-small",
    "chip-main",
  ];

  const switches = ["switch_button1", "switch_button2"];
  const batteries = ["battery1", "battery2", "battery3"];

  const [cutWires, setCutWires] = useState<string[]>([]);
  const [pulledFuses, setPulledFuses] = useState<string[]>([]);
  const [pulledEComps, setPulledEComps] = useState<string[]>([]);
  const [pulledBatteries, setPulledBatteries] = useState<string[]>([]);

  const [switchStates, setSwitchStates] = useState<Record<string, boolean>>({
    switch_button1: false,
    switch_button2: false,
  });

  const instructions: Instruction[] = getInstructionsForCode(code);

  const generateNewCode = () => {
    let newCode: number;

    do {
      newCode = generateCode();
    } while (previousCodes.includes(newCode));

    setPreviousCodes((prev) => [...prev, newCode]);
    setCode(newCode);
    setCurrentStep(0);
    buttonActionRef.current = null;
  };

  const handleSuccess = () => {
    if (currentStep !== instructions.length) return;

    const nextSuccess = success + 1;
    setSuccess(nextSuccess);

    if (nextSuccess >= maxSuccess) {
      onDefuse();
    } else {
      generateNewCode();
    }
  };

  const handleFailure = () => {
    const nextFailure = failure + 1;

    setFailure(nextFailure);
    buttonActionRef.current = null;

    if (nextFailure >= maxFailure) {
      if (!explodedRef.current) {
        explodedRef.current = true;
        onExplode();
      }
    } else {
      generateNewCode();
    }
  };

  const validateStep = (condition: boolean) => {
    if (condition) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleFailure();
    }
  };

  const autoSkip = () => {
    const instruction = instructions[currentStep];

    if (!instruction) return;

    // Skip instructions that do not match the serial number.
    if (
      instruction.condition?.serial &&
      !checkSerialCondition(instruction.condition.serial, serialNumber)
    ) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    // Skip already-used wires.
    if (
      instruction.action === "cut" &&
      instruction.wireColor &&
      cutWires.includes(instruction.wireColor)
    ) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    // Skip already-used fuses.
    if (
      instruction.action === "pull" &&
      instruction.fuseName &&
      pulledFuses.includes(instruction.fuseName)
    ) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    // Skip already-used electronic components.
    if (
      instruction.action === "pull" &&
      instruction.eCompName &&
      pulledEComps.includes(instruction.eCompName)
    ) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    // Skip already-used batteries.
    if (
      instruction.action === "pull" &&
      instruction.batteryName &&
      pulledBatteries.includes(instruction.batteryName)
    ) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    // Skip switches that are already in the required state.
    const switchName = instruction.switchName;

    if (switchName) {
      const isOn = switchStates[switchName];

      if (
        (instruction.action === "turnOn" && isOn) ||
        (instruction.action === "turnOff" && !isOn)
      ) {
        setCurrentStep((prev) => prev + 1);
      }
    }
  };

  // Handle code changes and automatic skipping.
  useEffect(() => {
    const instruction = instructions[currentStep];

    if (!instruction) {
      if (currentStep === instructions.length) {
        handleSuccess();
      }

      return;
    }

    setStartTime(timeLeft);
    autoSkip();
  }, [
    code,
    currentStep,
    cutWires,
    pulledFuses,
    pulledEComps,
    pulledBatteries,
    switchStates,
  ]);

  // Check time conditions.
  useEffect(() => {
    if (timeLeft <= 0 && !explodedRef.current) {
      explodedRef.current = true;
      onExplode();
      return;
    }

    const instruction = instructions[currentStep];

    if (!instruction) return;

    const timeCondition = instruction.condition?.time;

    if (
      timeCondition &&
      timeCondition.type === "withIn" &&
      !checkTimeCondition(timeCondition, timeLeft, startTime)
    ) {
      handleFailure();
    }
  }, [timeLeft]);

  const handleWireCut = (wireColor: string) => {
    if (cutWires.includes(wireColor)) return;

    setCutWires((prev) => [...prev, wireColor]);

    playSound("cut");

    const instruction = instructions[currentStep];

    const valid =
      instruction?.action === "cut" &&
      wireColor === instruction.wireColor;

    validateStep(
      valid &&
        checkTimeCondition(instruction.condition?.time, timeLeft, startTime)
    );
  };

  const handleFusePull = (fuseName: string) => {
    if (pulledFuses.includes(fuseName)) return;

    setPulledFuses((prev) => [...prev, fuseName]);

    playSound("fuse");

    const instruction = instructions[currentStep];

    const valid =
      instruction?.action === "pull" &&
      fuseName === instruction.fuseName;

    validateStep(
      valid &&
        checkTimeCondition(instruction.condition?.time, timeLeft, startTime)
    );
  };

  const handleECompPull = (eCompName: string) => {
    if (pulledEComps.includes(eCompName)) return;

    setPulledEComps((prev) => [...prev, eCompName]);

    playSound("fuse");

    const instruction = instructions[currentStep];

    const valid =
      instruction?.action === "pull" &&
      eCompName === instruction.eCompName;

    validateStep(
      valid &&
        checkTimeCondition(instruction.condition?.time, timeLeft, startTime)
    );
  };

  const handleBatteryPull = (batteryName: string) => {
    if (pulledBatteries.includes(batteryName)) return;

    setPulledBatteries((prev) => [...prev, batteryName]);

    playSound("fuse");

    const instruction = instructions[currentStep];

    const valid =
      instruction?.action === "pull" &&
      batteryName === instruction.batteryName;

    validateStep(
      valid &&
        checkTimeCondition(instruction.condition?.time, timeLeft, startTime)
    );
  };

  const handleSwitchButton = (switchName: string) => {
    const instruction = instructions[currentStep];

    if (!instruction) return;

    const currentState = switchStates[switchName];

    const valid =
      instruction.switchName === switchName &&
      ((instruction.action === "turnOn" && !currentState) ||
        (instruction.action === "turnOff" && currentState));

    setSwitchStates((prev) => ({
      ...prev,
      [switchName]: !prev[switchName],
    }));

    validateStep(
      valid &&
        checkTimeCondition(instruction.condition?.time, timeLeft, startTime)
    );
  };

  const handleButtonPressed = () => {
    const instruction = instructions[currentStep];

    buttonActionRef.current = null;

    if (!instruction) return;

    playSound("button");

    if (instruction.action === "press") {
      buttonActionRef.current = "press";

      validateStep(
        checkTimeCondition(instruction.condition?.time, timeLeft, startTime)
      );
    } else if (instruction.action === "hold") {
      buttonActionRef.current = "hold";
      setStartTime(timeLeft);
    } else {
      handleFailure();
    }
  };

  const handleButtonReleased = (wasHeld: boolean) => {
    const action = buttonActionRef.current;
    buttonActionRef.current = null;

    if (action !== "hold") return;

    const instruction = instructions[currentStep];

    if (!instruction || instruction.action !== "hold") return;

    if (!wasHeld) {
      handleFailure();
      return;
    }

    validateStep(
      checkTimeCondition(instruction.condition?.time, timeLeft, startTime)
    );
  };

  const handleKeyPressed = (key: string) => {
    const instruction = instructions[currentStep];

    if (!instruction) return;

    playSound("numpad");

    const valid =
      instruction.action === "keyPress" && instruction.keyNum === key;

    validateStep(valid);
  };

  return (
    <>
      <div className="large-container">
        <Menu />

        <div className="big-container">
          <div className="rectangle"></div>
          <div className="rectangle"></div>

          <div className="container">
            <div className="left">
              <div className="switch">
                <Switch
                  switches={switches}
                  switchStates={switchStates}
                  onSwitchToggle={handleSwitchButton}
                />
              </div>

              <div className="fuse">
                <Fuse
                  fuses={fuses}
                  pulledFuses={pulledFuses}
                  onFusePull={handleFusePull}
                />
              </div>
            </div>

            <div className="center">
              <div className="time-container">
                <div className="time-code-button-box">
                  <div className="box time">
                    <Timer
                      missCount={failure}
                      successCount={success}
                      timeLeft={timeLeft}
                      setTimeLeft={setTimeLeft}
                    />
                  </div>

                  <div className="code-button-box">
                    <div className="box code">
                      <GenCode Code_num={code} />
                    </div>
                  </div>
                </div>

                <div className="box button">
                  <Button
                    onPress={handleButtonPressed}
                    onRelease={handleButtonReleased}
                  />
                </div>
              </div>

              <div className="middle">
                <div className="circuitmain">
                  <div className="box circuit">
                    <ElectronicPanel
                      eComps={eComps}
                      pulledEComps={pulledEComps}
                      onECompPull={handleECompPull}
                    />
                  </div>

                  <div className="box serialnumber">
                    SN.{serialNumber}
                  </div>
                </div>

                <div className="box numpad">
                  <NumPad onKeyPress={handleKeyPressed} />
                </div>
              </div>
            </div>

            <div className="right">
              <div className="wire">
                <Wires
                  wires={wires}
                  cutWires={cutWires}
                  onWireCut={handleWireCut}
                />
              </div>

              <div className="battery">
                <Battery
                  batteries={batteries}
                  pulledBatteries={pulledBatteries}
                  onBatteryPull={handleBatteryPull}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Bomb;
