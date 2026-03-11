# 🎵 How to Add Your Music - Simple Guide

## Quick Steps

### Option 1: Match the Expected Filenames (Easiest)

1. Copy your MP3 files to the `songs/` folder
2. Rename them to match these exact names:

```
songs/freebird.mp3
songs/running_down_a_dream.mp3
songs/gravity.mp3
songs/hotel_california.mp3
songs/bohemian_rhapsody.mp3
songs/stairway_to_heaven.mp3
songs/born_to_run.mp3
songs/blackhole_sun.mp3
```

3. Refresh your browser - Done! ✅

### Option 2: Use Your Own Songs (Custom)

If you have different songs, like:
- `my_rock_song.mp3`
- `favorite_track.mp3`

#### Step 1: Copy files to songs/ folder
Put your MP3s in: `c:\Users\KIIT\Desktop\PROJECTS\Radio\songs\`

#### Step 2: Edit script.js

Open `script.js` and find this section (around line 28):

```javascript
this.stations = [
    {
        name: "ROCK CLASSICS FM",
        frequency: 88.5,
        type: "music",
        songs: [
            {
                title: "Free Bird - Lynyrd Skynyrd",
                commentary: "commentary/freebird_intro.mp3",
                song: "songs/freebird.mp3",  // ← CHANGE THIS
                duration: 549
            }
```

**Change the `song:` line to match YOUR filename:**

```javascript
song: "songs/my_rock_song.mp3",  // Your actual file!
```

**Also update the title:**

```javascript
title: "My Awesome Song - Cool Artist",
```

#### Step 3: Remove or comment out commentary (optional)

If you don't have DJ commentary files, change:
```javascript
commentary: "commentary/freebird_intro.mp3",
```

To:
```javascript
commentary: null,  // or just delete this line
```

## 🎯 Complete Example

Let's say you have two songs:
- `thunder_road.mp3`
- `sweet_child.mp3`

**In the songs/ folder:**
```
songs/
  ├── thunder_road.mp3
  └── sweet_child.mp3
```

**In script.js, change to:**

```javascript
{
    name: "MY ROCK STATION",
    frequency: 88.5,
    type: "music",
    songs: [
        {
            title: "Thunder Road - Bruce Springsteen",
            song: "songs/thunder_road.mp3",
            duration: 290
        },
        {
            title: "Sweet Child O' Mine - Guns N' Roses",
            song: "songs/sweet_child.mp3",
            duration: 356
        }
    ],
    currentSong: 0,
    dj: "Rock DJ"
}
```

Notice I removed the `commentary` line completely - it's optional!

## ⚡ Super Quick Test

**Want to test with just ONE song?**

1. Put ANY MP3 in `songs/` folder (let's say `test.mp3`)

2. Open `script.js`, find line 37:
```javascript
song: "songs/freebird.mp3",
```

3. Change it to:
```javascript
song: "songs/test.mp3",
```

4. Refresh browser and click station 1!

## 💡 Tips

- **Song duration**: Just estimate in seconds (3 min song = 180 seconds)
- **Commentary is optional**: Delete or set to `null` if you don't have it
- **Case matters**: `Song.mp3` is different from `song.mp3`
- **Spaces are okay**: File names can have spaces: `"songs/My Song.mp3"`

## 🎸 Pre-Made Station Template

Copy this into script.js to quickly add your songs:

```javascript
{
    name: "MY CUSTOM STATION",
    frequency: 95.5,
    type: "music",
    songs: [
        {
            title: "Song 1 - Artist 1",
            song: "songs/your_song1.mp3",
            duration: 180
        },
        {
            title: "Song 2 - Artist 2",
            song: "songs/your_song2.mp3",
            duration: 200
        },
        {
            title: "Song 3 - Artist 3",
            song: "songs/your_song3.mp3",
            duration: 240
        }
    ],
    currentSong: 0,
    dj: "Your DJ Name"
}
```

Just replace the filenames with yours!

## ✅ Checklist

- [ ] MP3 files copied to `songs/` folder
- [ ] Filenames match what's in `script.js` OR
- [ ] `script.js` updated to match your filenames
- [ ] Browser refreshed
- [ ] Clicked Play button
- [ ] Rocking out! 🎸

---

**Need help?** Check the browser console (F12) - it will tell you if files are missing!
