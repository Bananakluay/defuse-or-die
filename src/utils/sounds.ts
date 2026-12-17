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

export const playSound = (name: keyof typeof sounds) => {
  const sound = sounds[name];

  sound.pause();
  sound.currentTime = 0;
  void sound.play().catch(console.error);
};

export const playSoundAndWait = (name: keyof typeof sounds) => {
  const sound = sounds[name];

  sound.pause();
  sound.currentTime = 0;

  return new Promise<void>((resolve) => {
    sound.onended = () => resolve();
    sound.play().catch(() => resolve());
  });
};
