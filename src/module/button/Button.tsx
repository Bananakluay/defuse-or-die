import './Button.css';
import React, { useRef, useEffect } from 'react';

type Props = {
  onPress?: () => void;
  onHold?: () => void;
  onRelease?: (wasHeld: boolean) => void;
};

const PushButton: React.FC<Props> = ({
  onPress = () => {},
  onHold = () => {},
  onRelease = () => {},
}) => {
  const isMouseDown = useRef(false);
  const isHolding = useRef(false);

  const holdTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep the latest callbacks.
  const callbacks = useRef({ onPress, onHold, onRelease });
  callbacks.current = { onPress, onHold, onRelease };

  const handleMouseDown = () => {
    if (isMouseDown.current) return;

    isMouseDown.current = true;
    isHolding.current = false;

    callbacks.current.onPress();

    holdTimeout.current = setTimeout(() => {
      if (!isMouseDown.current) return;

      isHolding.current = true;
      callbacks.current.onHold();
    }, 500);
  };

  const handleMouseUp = () => {
    if (!isMouseDown.current) return;

    if (holdTimeout.current) {
      clearTimeout(holdTimeout.current);
      holdTimeout.current = null;
    }

    const wasHeld = isHolding.current;

    isMouseDown.current = false;
    isHolding.current = false;

    callbacks.current.onRelease(wasHeld);
  };

  const handleMouseUpRef = useRef(handleMouseUp);
  handleMouseUpRef.current = handleMouseUp;

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      handleMouseUpRef.current();
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);

    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);

      if (holdTimeout.current) {
        clearTimeout(holdTimeout.current);
      }
    };
  }, []);

  return (
    <div className="bg-button">
      <button
        className="mybutton"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      />
    </div>
  );
};

export default PushButton;
