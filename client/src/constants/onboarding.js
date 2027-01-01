export const MASCOT = "/duck.svg";
export const ONBOARDING_FIRE = "/fire.png";

// Only one sprite exists for now, so the extra options are colour variants of it.
// Add new entries here (with their own `src`) when more sprites are available.
export const CHARACTERS = [
  { id: "default", src: "/character.png", className: "" },
  { id: "forest", src: "/character.png", className: "hue-rotate-90" },
  { id: "ember", src: "/character.png", className: "-hue-rotate-60" },
  { id: "dusk", src: "/character.png", className: "hue-rotate-180" },
];

export const getCharacter = (id) =>
  CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];

// The character before (-1) or after (1) the given one, going round at the ends
export const getNextCharacter = (id, direction) => {
  const index = CHARACTERS.indexOf(getCharacter(id));
  return CHARACTERS[(index + direction + CHARACTERS.length) % CHARACTERS.length];
};

export const ONBOARDING_INTRO =
  "Welcome to your new home! After your Uncle Carl mysteriously left the village, he passed down his neglected forest to you";

export const ONBOARDING_CHARACTER_HINT =
  "Don't worry, you can change that in the configurations later!";

export const ONBOARDING_DONE =
  "You're all set! Take care of the forest and keep the fire away from your trees.";
