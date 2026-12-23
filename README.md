# 🚀 Secret Mission

An English story game for young learners (about 7 to 8 years old). The class picks a character, plays six short episodes and builds a rocket to fly home.

**▶ [Play the game](https://ashadrian96.github.io/secret-mission/)**

![The title screen with the four characters](images/title.png)

## The six episodes

| Episode | What the class does | English practised |
|---|---|---|
| 1. Where Is My Lunch? | Name the blurry picture, then find it | *What is it? It is an apple. Can you find the apple?* |
| 2. Fix Zip | Tell a broken robot if it is right or wrong | *Yes, it is. No, it isn't.* |
| 3. The Big Egg | Listen and choose to help the egg hatch | *Which one is the milk?* |
| 4. Dragon Shuffle | Watch the boxes move and find the picture | *Where is the egg?* |
| 5. Lights Off | Search a dark room with a torch | *It is the cake.* |
| 6. Time to Fly | Listen and pack the bag in order | *Pack the banana. Then the milk.* |

Every episode ends with **Your turn**: a character asks the class one question about themselves (*What's your name? How old are you?*), and pupils answer in pairs.

![Zip asks: What's your name?](images/turn.png)

![Choosing an episode](images/episodes.png)

![The ending: everyone is home for dinner](images/ending.png)

## For teachers

**[Teacher guide](https://ashadrian96.github.io/secret-mission/teacher-guide.html)**: KP2027 Tahun 1 learning standards for each episode, what to listen for (PL1 to PL3), and a class checklist to print.

- Made for one big classroom screen. It works with a mouse or touch.
- Open **Settings** to change the team name, the words (3 to 8) and the story lines.
- **Practice run** lets you try an episode without changing the class's progress.
- Progress is saved only in the browser you play in. Nothing is sent anywhere.
- **Add to desktop** on the title screen puts the game icon on the computer (or on the home screen of a phone or tablet). The shortcut still needs internet.
- To play without internet, choose **Code → Download ZIP**, unzip it and open `index.html`. Keep all the other files and the `art` folder next to it.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game: design, characters and code |
| `teacher-guide.html` | Learning standards, how to run an episode, and a checklist to print |
| `art/` | The logo, painted places, characters and story objects |
| `act.js` | How the characters act: feelings, blinking, talking, jumping |
| `dragon.js`, `zip.js` | The dragon and Zip as puppets with moving parts |
| `voices.js` | The recorded voices (large, not made to be edited) |
| `icons/`, `manifest.webmanifest` | The game icon for browser tabs and home screens |
| `images/` | Pictures for this page |

## Guide for editing

Everything is plain HTML, CSS and JavaScript, with no build step and no libraries.

**Where the creative parts are in `index.html`**

| To change | Look for |
|---|---|
| Colours, sizes, animations | the `<style>` block |
| Painted places | `art/ep1.webp` to `ep6.webp` (1280 × 720) |
| Glowing lights and fireflies | `PLACE`, `setPlace` |
| Characters | `CHARS`, `heroArt`, and `R.kinds.hero` in `act.js` |
| Feelings and moves | `R.moods` and `R.moves` in `act.js` |
| Clothes | `ITEMS`, `OFFERS` |
| Robot, dragon, egg | `zip.js`, `dragon.js`, `egg`, and their pictures in `art/` |
| Title screen | `title` |
| The questions in Your turn | `TURN` |
| The ending at home | `HOME`, `homecoming` |
| Which words take *a*, *an* or nothing | `COUNT`, `NONE` |
| Rocket | `PARTS`, `rocket` |
| Dark room | `ROOM` |
| Sound effects | `tone`, `ding`, `fanfare`, `SOUND` |

**Please keep**

1. Works offline: no libraries, web fonts or online images. New pictures go in `art/`.
2. The words the characters say. A changed sentence has no recording and falls back to the computer voice.
3. The 1280 × 720 stage, and text big enough to read from the back of a classroom.
4. Saved progress: the `KEY` name and the fields inside `S`.
5. Support for any 3 to 8 words, including long ones such as "strawberry".
6. No coins, shops, scores, rankings, countdowns or random prizes.

## Credits

Voices made with [ElevenLabs](https://elevenlabs.io). The logo, painted places, Zip, the dragon, the egg, the rocket and the story objects were made with Google Gemini.
