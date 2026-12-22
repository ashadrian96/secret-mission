# 🚀 Secret Mission

An English story game for young learners (about 7 to 8 years old). The class picks a character, plays six short episodes and builds a rocket to fly home.

**▶ [Play the game](https://ashadrian96.github.io/secret-mission/)**

![The menu, with a cat character and the Start mission button](images/menu.png)

## The six episodes

| Episode | What the class does | English practised |
|---|---|---|
| 1. Something Is Lost | Name the blurry picture, then find it | *What is it? It is the apple.* |
| 2. Fix Zip | Tell a broken robot if it is right or wrong | *Yes, it is. No, it isn't.* |
| 3. The Big Egg | Listen and choose to help the egg hatch | *Which one is the milk?* |
| 4. Dragon Shuffle | Watch the boxes move and find the picture | *Where is the egg?* |
| 5. Lights Off | Search a dark room with a torch | *It is the cake.* |
| 6. Time to Fly | Listen and pack the bag in order | *Pack the banana. Then the milk.* |

![Choosing an episode](images/episodes.png)

![Episode 6: packing in order](images/game.png)

## The sock hunt

One silly sock turns up in every episode. Let the class spot it: under the blanket (1), on Zip (2), on the baby dragon (3), in the dragon's box (4), on Zip's foot (5) and flying from the rocket (6).

## For teachers

- Made for one big classroom screen. It works with a mouse or touch.
- Open **Settings** to change the team name, the words (3 to 8) and the story lines.
- **Practice run** lets you try an episode without changing the class's progress.
- Progress is saved only in the browser you play in. Nothing is sent anywhere.
- To play without internet, choose **Code → Download ZIP**, unzip it and open `index.html`. Keep `voices.js` and the `art` folder next to it.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game: design, characters and code |
| `art/` | The six painted places, the sock and Zip's hand |
| `voices.js` | The recorded voices (large, not made to be edited) |
| `images/` | Pictures for this page |

## Guide for editing

Everything is plain HTML, CSS and JavaScript, with no build step and no libraries.

**Where the creative parts are in `index.html`**

| To change | Look for |
|---|---|
| Colours, sizes, animations | the `<style>` block |
| Painted places | `art/ep1.webp` to `ep6.webp` (1280 × 720) |
| Glowing lights and fireflies | `PLACE`, `setPlace` |
| The travelling sock | `SOCK`, `hangSock`, `sockPic` |
| Characters | `CHARS`, `EYES`, `SMILE`, `heroArt` |
| Clothes | `ITEMS`, `OFFERS` |
| Robot, dragon, egg | `zip`, `DRAGON`, `egg` |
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

Voices made with [ElevenLabs](https://elevenlabs.io). Background paintings and props made with Google Gemini.
