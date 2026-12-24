# Family Rosary

A rosary companion that follows the Church year. It began as a family Advent
calendar and now keeps going all year.

**Advent** is the family season. Each rosary unlocks a piece of your patron saint's
painting, and every day the whole family prays unlocks a piece of the nativity.
There is a family board with nudges and cheers.

**The rest of the year** everyone prays at their own pace. There is no family
puzzle or board then. Each season gets its own puzzle, from one sacred painting:

- Christmas (Dec 25 – Baptism of the Lord)
- Ordinary Time in winter
- Lent
- Easter (to Pentecost)
- then one puzzle per month until the next Advent

The Progress tab shows your streaks, and a trophy shelf keeps your past puzzles.

Other things that change with the season:

- **Mysteries.** The usual weekly order outside Advent: Glorious on Sundays.
  Joyful on Sundays in Advent and Christmas, and Joyful through the Christmas Octave.
- **Colours.** The angel's robe and the saints' sashes follow the liturgical colour.
- **Make-up days.** Outside Advent you can make up a missed day for 7 days.
- **Extras.** Feast days, a private Lenten promise, and a list of prayer intentions.

## What's in here

| File | What it is |
| --- | --- |
| `js/config.js` | **The file you edit**: family names, saints, passcode, Firebase, test mode |
| `js/content/saints.js` | Saint stories, miracles, patronage, facts, quotes, prayers, novenas, mascots |
| `js/content/mysteries.js` | The 20 mysteries with Scripture, fruit, and meditation |
| `js/calendar.js` | The Church year: seasons, chapters, feasts, which mysteries each day |
| `js/content/verses.js` | One Douay-Rheims verse for each day of Advent |
| `js/content/verses-year.js` | Verses for Christmas, Lent, Easter, and Ordinary Time |
| `js/content/saints-extra.js` | More facts and quotes per saint, so they last all year |
| `img/puzzles/` | Public-domain paintings used for the puzzles (credits are shown in the app) |

## Going live (about 20 minutes)

### 1. Make the GitHub repository
1. On github.com, click **+** (top right), then **New repository**.
2. Name it `advent-rosary`, set it to **Public** (free GitHub Pages needs this), and click **Create repository**.
3. Upload these files (Claude can push them for you once the repository exists).

### 2. Turn on GitHub Pages
1. In the repository, open **Settings**, then **Pages**.
2. Under **Branch**, pick `main` and `/ (root)`, then **Save**.
3. After a minute the site is live at `https://YOUR-USERNAME.github.io/advent-rosary/`.

### 3. Share progress between phones (Firebase, free)
1. Go to console.firebase.google.com and click **Create a project** (no Analytics needed).
2. Click the **</>** (Web) icon to add a web app. Copy the `firebaseConfig` object it shows.
3. Under **Build**, open **Authentication**, then **Sign-in method**, and enable **Anonymous**.
4. Under **Build**, open **Firestore Database**, click **Create database**, and choose **production mode**.
5. In Firestore's **Rules** tab, paste this and **Publish**:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{db}/documents {
       match /families/{fam} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```
6. Paste the config into `FIREBASE_CONFIG` in `js/config.js`.

### 4. Before sharing with the family
- In `js/config.js`, set `TEST_MODE = false`.
- Change the passcode: in test mode, use **Me → Make a passcode hash**, and paste the result into `PASSCODE_SHA256`.
- Send everyone the link. On iPhone: **Share → Add to Home Screen**. On Android: **⋮ → Add to Home screen**.

## About the passcode
The passcode keeps casual visitors out. It is not bank-grade security: the site's code is public on GitHub.
Don't put anything private in the app.
