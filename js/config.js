// ─────────────────────────────────────────────────────────────
//  Family settings. This is the one file you edit to change
//  who is in the family, their patron saints, or the passcode.
// ─────────────────────────────────────────────────────────────

export const FAMILY_NAME = "Thomas Family";

// saint: an id from js/content/saints.js, or null to let them pick in the app
// (until they do, their mascot is their Guardian Angel).
export const MEMBERS = [
  { id: "chad",    name: "Chad",    saint: "michael" },
  { id: "rebecca", name: "Rebecca", saint: null },
  { id: "jackson", name: "Jackson", saint: "vitus" },
  { id: "addie",   name: "Addie",   saint: "gemma" },
  { id: "ava",     name: "Ava",     saint: null },
];

// SHA-256 of the lowercase family passcode. The test passcode is "advent".
// To change it, open the site, go to Settings → "Make a passcode hash",
// and paste the result here.
export const PASSCODE_SHA256 =
  "80c8a5498a7ed3774350fc393b5ef4bf08307d457044b98ae927619a231d2eef";

// Firebase: leave as null to keep everything on this one device (test mode).
// When you are ready to share progress across phones, paste the config
// object from the Firebase console here (see README.md, step 3).
export const FIREBASE_CONFIG = null;

// Which Firestore document holds the family's data.
export const FAMILY_DOC = "families/thomas";

// Test tools: lets you pretend to be anyone and jump to any date.
// Turn off (false) before sharing the real site with the family.
export const TEST_MODE = false;
