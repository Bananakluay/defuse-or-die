import { SerialCondition, TimeCondition } from "./Instruction";

// Check time conditions.
export const checkTimeCondition = (
  timeCondition: TimeCondition | undefined,
  timeLeft: number,
  startTime: number,
): boolean => {
  if (!timeCondition) return true;

  // Must complete within the specified duration.
  if (timeCondition.type === "withIn") {
    return timeLeft >= startTime - timeCondition.value * 1000;
  }

  // Check whether the displayed timer contains the specified number.
  if (timeCondition.type === "at") {
    const seconds = Math.floor((timeLeft % 60000) / 1000);
    const result = seconds % 10 === timeCondition.value;

    console.log("[TIME CONDITION]", {
      timeLeft,
      seconds,
      required: timeCondition.value,
      result,
    });

    return result;
  }

  return true;
};

// Check serial number conditions.
export const checkSerialCondition = (
  serialCondition: SerialCondition | undefined,
  serialNumber: string,
): boolean => {
  if (!serialCondition) return true;

  if (
    serialCondition.contains &&
    !serialNumber.includes(serialCondition.contains)
  ) {
    return false;
  }

  if (
    serialCondition.notContains &&
    serialNumber.includes(serialCondition.notContains)
  ) {
    return false;
  }

  if (serialCondition.even !== undefined) {
    const lastChar = serialNumber[serialNumber.length - 1];

    const isEven = /\d/.test(lastChar)
      ? parseInt(lastChar, 10) % 2 === 0
      : false;

    if (serialCondition.even !== isEven) {
      return false;
    }
  }

  if (
    serialCondition.startsWith &&
    !serialNumber.startsWith(serialCondition.startsWith)
  ) {
    return false;
  }

  if (
    serialCondition.endsWith &&
    !serialNumber.endsWith(serialCondition.endsWith)
  ) {
    return false;
  }

  return true;
};
