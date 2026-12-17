const sounds = {
  button: new Audio("/teet.mp3"),
  cut: new Audio("/cut.mp3"),
  fuse: new Audio("/fuse.mp3"),
  numpad: new Audio("/numpad.mp3"),
  explode: new Audio("/boooom.mp3"),
  switch1: new Audio("/switch.mp3"),
  switch2: new Audio("/switch2.mp3"),
  success: new Audio("/success.mp3"),
  failure: new Audio("/failure.mp3"),
  winner: new Audio("/winner.mp3"),
};

// Shared Web Audio context for countdown beeps
let audioContext: AudioContext | null = null;

export const startAudio = async (): Promise<void> => {
  if (!audioContext) {
    audioContext = new AudioContext();
  }

  if (audioContext.state !== "running") {
    await audioContext.resume();
  }
};

export const playBeep = (): boolean => {
  if (!audioContext || audioContext.state !== "running") {
    return false;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "square";
  oscillator.frequency.value = 1000;

  gain.gain.setValueAtTime(0.06, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.1);

  return true;
};

export const playSound = (name: keyof typeof sounds): void => {
  const sound = sounds[name];

  sound.pause();
  sound.currentTime = 0;

  // Reduce failure sound volume
  sound.volume = name === "failure" ? 0.25 : 1;

  void sound.play().catch(console.error);
};

export const playSoundAndWait = (name: keyof typeof sounds): Promise<void> => {
  const sound = sounds[name];

  sound.pause();
  sound.currentTime = 0;

  return new Promise<void>((resolve) => {
    sound.onended = () => resolve();
    void sound.play().catch(() => resolve());
  });
};
