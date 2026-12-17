import "./Button.css";
import { useRef, useEffect } from "react";

type Props = {
  onPressStart?: () => void;
  onPress?: () => void;
  onHold?: () => void;
  onRelease?: (wasHeld: boolean) => void;
  getTimeLeft?: () => number;
};

const PushButton = ({
  onPressStart = () => {},
  onPress = () => {},
  onHold = () => {},
  onRelease = () => {},
  getTimeLeft = () => 0,
}: Props) => {
  const isPointerDown = useRef(false);
  const isHolding = useRef(false);
  const holdTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const callbacks = useRef({
    onPressStart,
    onPress,
    onHold,
    onRelease,
    getTimeLeft,
  });

  callbacks.current = {
    onPressStart,
    onPress,
    onHold,
    onRelease,
    getTimeLeft,
  };

  const getTimerInfo = () => {
    const timeLeft = callbacks.current.getTimeLeft();

    return {
      timeLeft,
      seconds: Math.floor((timeLeft % 60000) / 1000),
      lastDigit: Math.floor((timeLeft % 60000) / 1000) % 10,
      timestamp: performance.now().toFixed(0),
    };
  };

  const log = (event: string) => {
    console.log(`[BUTTON] ${event}`, getTimerInfo());
  };

  const clearHoldTimeout = () => {
    if (holdTimeout.current !== null) {
      clearTimeout(holdTimeout.current);
      holdTimeout.current = null;
    }
  };

  const handlePointerDown = () => {
    if (isPointerDown.current) return;

    isPointerDown.current = true;
    isHolding.current = false;

    log("POINTER DOWN");

    console.log("[BUTTON] Calling onPressStart");
    callbacks.current.onPressStart();

    holdTimeout.current = setTimeout(() => {
      if (!isPointerDown.current) return;

      isHolding.current = true;

      log("HOLD TRIGGERED (500ms)");

      console.log("[BUTTON] Calling onHold");
      callbacks.current.onHold();
    }, 500);
  };

  const handlePointerUp = () => {
    if (!isPointerDown.current) return;

    clearHoldTimeout();

    const wasHeld = isHolding.current;

    log(wasHeld ? "RELEASE AFTER HOLD" : "NORMAL PRESS RELEASE");

    isPointerDown.current = false;
    isHolding.current = false;

    if (!wasHeld) {
      console.log("[BUTTON] Calling onPress");
      callbacks.current.onPress();
    }

    console.log("[BUTTON] Calling onRelease", { wasHeld });
    callbacks.current.onRelease(wasHeld);

    console.log("[BUTTON] onRelease callback completed");
  };

  const handlePointerCancel = () => {
    if (!isPointerDown.current) return;

    clearHoldTimeout();

    log("POINTER CANCEL");

    isPointerDown.current = false;
    isHolding.current = false;
  };

  const handlePointerUpRef = useRef(handlePointerUp);
  handlePointerUpRef.current = handlePointerUp;

  useEffect(() => {
    const handleGlobalPointerUp = () => {
      handlePointerUpRef.current();
    };

    const handleGlobalPointerCancel = () => {
      if (!isPointerDown.current) return;

      clearHoldTimeout();
      log("GLOBAL POINTER CANCEL");

      isPointerDown.current = false;
      isHolding.current = false;
    };

    document.addEventListener("pointerup", handleGlobalPointerUp);
    document.addEventListener("pointercancel", handleGlobalPointerCancel);

    return () => {
      document.removeEventListener("pointerup", handleGlobalPointerUp);
      document.removeEventListener("pointercancel", handleGlobalPointerCancel);
      clearHoldTimeout();
    };
  }, []);

  return (
    <div className="bg-button">
      <button
        type="button"
        className="mybutton"
        onPointerDown={handlePointerDown}
        onPointerCancel={handlePointerCancel}
        onContextMenu={(event) => event.preventDefault()}
      />
    </div>
  );
};

export default PushButton;
