// ─────────────────────────────────────────────────────────────
//  Family settings. This is the one file you edit to change
//  who is in the family, their patron saints, or the passcode.
// ─────────────────────────────────────────────────────────────

export const FAMILY_NAME = "Thomas Family";

// saint: an id from js/content/saints.js, or null to let them pick in the app
// (until they do, their mascot is their Guardian Angel).
export const MEMBERS = [
  { id: "chad",    name: "Chad",    saint: "michael" },
  { id: "rebecca", name: "Rebecca", saint: "cecilia" },
  { id: "jackson", name: "Jackson", saint: "vitus" },
  { id: "addie",   name: "Addie",   saint: "gemma" },
  { id: "ava",     name: "Ava",     saint: "christina" },
];

// SHA-256 of the lowercase family passcode (capital letters don't matter when typing it).
// To change it, ask Claude, or compute the SHA-256 of the new lowercase passcode.
export const PASSCODE_SHA256 =
  "7618e15f6474bafd8f57e45f5b9b50259611b11078695107dc119c1805155285";

// Firebase: leave as null to keep everything on this one device (test mode).
// When you are ready to share progress across phones, paste the config
// object from the Firebase console here (see README.md, step 3).
export const FIREBASE_CONFIG = null;

// Which Firestore document holds the family's data.
export const FAMILY_DOC = "families/thomas";

// Test tools: lets you pretend to be anyone and jump to any date.
// Turn off (false) before sharing the real site with the family.
export const TEST_MODE = false;
