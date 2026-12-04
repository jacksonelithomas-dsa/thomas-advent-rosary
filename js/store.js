// Where the family's progress is kept.
//  • LocalStore: this browser only (used for testing, and as a fallback).
//  • FirebaseStore: one shared Firestore document for the whole family,
//    so every phone sees everyone's progress live.
//
// Shape of the data:
// {
//   members: { chad: { saint: "michael", setupDone: true,
//                      logs: { "2026-12-01": { time:"20:15", where:"Home", with:["ava"], others:"",
//                                              loggedAt: ISO, late: false, backfill: false } } } },
//   nudges: [ { id, from, to, at: ISO, text } ],
//   cheers: [ { id, from, to, day, at } ]
// }

import { FIREBASE_CONFIG, FAMILY_DOC, MEMBERS } from "./config.js";

const empty = () => ({
  members: Object.fromEntries(MEMBERS.map((m) => [m.id, { saint: m.saint, logs: {}, setupDone: false }])),
  nudges: [],
  cheers: [],
});

// Fill in anything missing, e.g. after a family member was added to config.js.
function normalize(s) {
  const base = empty();
  s = s && typeof s === "object" ? s : {};
  s.members = s.members || {};
  for (const id of Object.keys(base.members)) {
    const m = (s.members[id] = s.members[id] || base.members[id]);
    m.logs = m.logs || {};
    if (m.saint === undefined) m.saint = base.members[id].saint;
  }
  s.nudges = s.nudges || [];
  s.cheers = s.cheers || [];
  return s;
}

const safe = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
export { safe as storage };

class LocalStore {
  constructor() { this.key = "advent-rosary:data"; this.subs = new Set(); this.kind = "local"; }
  async load() {
    let raw = null; try { raw = JSON.parse(safe.get(this.key)); } catch {}
    this.state = normalize(raw);
    try { addEventListener("storage", (e) => { if (e.key === this.key) { this.state = normalize(JSON.parse(e.newValue)); this.emit(); } }); } catch {}
  }
  emit() { this.subs.forEach((f) => f(this.state)); }
  subscribe(f) { this.subs.add(f); return () => this.subs.delete(f); }
  save() { safe.set(this.key, JSON.stringify(this.state)); this.emit(); }
  async logDay(who, day, entry) { this.state.members[who].logs[day] = entry; this.save(); }
  async unlogDay(who, day) { delete this.state.members[who].logs[day]; this.save(); }
  async setMember(who, patch) { Object.assign(this.state.members[who], patch); this.save(); }
  async push(list, item) { this.state[list].push(item); this.state[list] = this.state[list].slice(-300); this.save(); }
  async replaceAll(s) { this.state = normalize(s); this.save(); }
}

class FirebaseStore {
  constructor(cfg) { this.cfg = cfg; this.subs = new Set(); this.kind = "firebase"; this.state = normalize(null); }
  async load() {
    const v = "10.14.1";
    const app = await import(`https://www.gstatic.com/firebasejs/${v}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${v}/firebase-firestore.js`);
    const auth = await import(`https://www.gstatic.com/firebasejs/${v}/firebase-auth.js`);
    this.fs = fs;
    this.step = "signing in";
    const fa = app.initializeApp(this.cfg);
    await auth.signInAnonymously(auth.getAuth(fa));
    this.step = "signed in, opening database";
    this.db = fs.getFirestore(fa);
    this.ref = fs.doc(this.db, FAMILY_DOC);
    this.step = "signed in, reading database";
    const snap = await fs.getDoc(this.ref);
    if (!snap.exists()) await fs.setDoc(this.ref, empty());
    this.step = "database opened, listening";
    await new Promise((resolve, reject) => {
      fs.onSnapshot(this.ref, (d) => { this.state = normalize(d.data()); this.emit(); resolve(); }, reject);
    });
  }
  emit() { this.subs.forEach((f) => f(this.state)); }
  subscribe(f) { this.subs.add(f); return () => this.subs.delete(f); }
  upd(path, value) { return this.fs.updateDoc(this.ref, new this.fs.FieldPath(...path), value); }
  async logDay(who, day, entry) { await this.upd(["members", who, "logs", day], entry); }
  async unlogDay(who, day) { await this.upd(["members", who, "logs", day], this.fs.deleteField()); }
  async setMember(who, patch) {
    for (const [k, v] of Object.entries(patch)) await this.upd(["members", who, k], v);
  }
  async push(list, item) { await this.upd([list], this.fs.arrayUnion(item)); }
  async replaceAll(s) { await this.fs.setDoc(this.ref, normalize(s)); }
}

export async function openStore() {
  if (FIREBASE_CONFIG) {
    try {
      const s = new FirebaseStore(FIREBASE_CONFIG);
      await Promise.race([s.load(), new Promise((_, no) => setTimeout(() => no(new Error(`database didn't answer (${s.step || "starting"})`)), 15000))]);
      return s;
    } catch (e) {
      console.error("Firebase failed, using this device only", e);
      const s = new LocalStore(); await s.load(); s.failed = e.code || e.message || "unknown error"; return s;
    }
  }
  const s = new LocalStore(); await s.load(); return s;
}
