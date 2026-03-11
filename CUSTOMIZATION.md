# 🎨 Customization Guide

Make the radio truly yours! Here's how to customize everything.

## 🎵 Adding Your Own Music Stations

### Step 1: Open `script.js`

Find the `this.stations` array (around line 30).

### Step 2: Add a New Station

Copy this template and add it to the array:

```javascript
{
    name: "YOUR STATION NAME",          // Display name
    frequency: 92.5,                     // FM frequency (88.0-108.0)
    type: "music",                       // "music" or "real"
    songs: [
        {
            title: "Song Title - Artist Name",
            commentary: "commentary/your_intro.mp3",  // Optional
            song: "songs/your_song.mp3",              // Path to MP3
            duration: 240                              // Seconds
        },
        {
            title: "Another Song - Artist",
            commentary: "commentary/another_intro.mp3",
            song: "songs/another_song.mp3",
            duration: 180
        }
    ],
    currentSong: 0,                      // Always start at 0
    dj: "DJ Name"                        // DJ character name
}
```

### Step 3: Add More Songs to Existing Stations

Find the station you want to modify and add songs to its `songs` array:

```javascript
{
    name: "ROCK CLASSICS FM",
    // ... other properties
    songs: [
        // ... existing songs
        {
            title: "Sweet Child O' Mine - Guns N' Roses",
            commentary: "commentary/sweet_child_intro.mp3",
            song: "songs/sweet_child_o_mine.mp3",
            duration: 356
        }
    ]
}
```

## 🎨 Changing Colors & Appearance

### Neon Colors

Edit `style.css` to change the main colors:

```css
/* Radio title color */
.radio-title {
    color: #ff6b35;  /* Change this! */
    text-shadow: 
        0 0 10px #ff6b35,  /* Change these too */
        0 0 20px #ff6b35,
        0 0 30px #ff1744;
}

/* Frequency display color */
.frequency-text {
    color: #00ffff;  /* Cyan - change to your preference */
}

/* Station name color */
.station-name {
    color: #ffaa00;  /* Orange/gold */
}

/* Now playing text */
.now-playing {
    color: #00ff88;  /* Green */
}
```

### Background Gradient

```css
.background {
    background: linear-gradient(
        135deg, 
        #1a0933 0%,     /* Dark purple - change these */
        #2d1b3d 50%, 
        #1a0933 100%
    );
}
```

### Button Colors

```css
/* Play button */
.btn-play {
    background: linear-gradient(145deg, #ff6b35, #ff4500);
    border-color: #ff4500;
}

/* Random button */
.btn-random {
    background: linear-gradient(145deg, #00ff88, #00cc66);
    border-color: #00aa55;
}
```

### Scanline Effect

Make scanlines more/less visible:

```css
.scanlines {
    background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.15),  /* Increase for darker, decrease for lighter */
        rgba(0, 0, 0, 0.15) 1px,
        transparent 1px,
        transparent 2px
    );
}
```

## 📻 Adding Internet Radio Stations

### Option 1: Manual Addition

Add a real streaming station:

```javascript
{
    name: "YOUR RADIO STATION",
    frequency: 95.5,
    type: "real",
    streamUrl: "http://stream.yourradio.com:8000/stream",  // Stream URL
    dj: "Live Radio"
}
```

### Option 2: Find Radio Stations

1. Visit [Radio Browser](https://www.radio-browser.info/)
2. Search for stations you like
3. Copy the stream URL
4. Add to your station list

## 🎙️ Customizing DJ Names

In `script.js`, change DJ names for each station:

```javascript
{
    name: "ROCK CLASSICS FM",
    // ...
    dj: "Johnny Rawk"  // Change to anything you want!
}
```

Ideas for DJ names:
- Classic Rock: Rock Reynolds, Johnny Thunders, Max Volume
- Pop: DJ Sparkle, Pop Princess, Beat Master
- Jazz: Smooth Jazz Joe, The Velvet Voice, Luna Blue
- Electronic: Cyber Kid, Digital Dave, Neon Nancy
- Country: Cowboy Cal, Nashville Nancy, Honky Tonk Hank

## ⌨️ Changing Keyboard Shortcuts

Edit the keyboard event listener in `script.js` (around line 270):

```javascript
switch(e.key) {
    case 'r':  // Change 'r' to any key you want
    case 'R':
        this.randomStation();
        break;
        
    case ' ':  // Space bar for play/pause
        this.togglePlayPause();
        break;
        
    // Add your own shortcuts!
    case 'm':  // Example: 'M' to mute
        this.setVolume(0);
        break;
}
```

## 📏 Changing Radio Size

Make the radio bigger or smaller in `style.css`:

```css
.radio-body {
    width: 600px;  /* Change this! Try 800px for bigger, 400px for smaller */
    padding: 40px;
}
```

## 🔊 Adjusting Default Volume

In `script.js`, change the initial volume (line 25):

```javascript
this.volume = 0.7;  // 0.0 (silent) to 1.0 (max) - change to your preference
```

## 🎭 Station Display Customization

### Change Font

Add a different Google Font in `index.html` `<head>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
```

Then in `style.css`:

```css
body {
    font-family: 'Press Start 2P', monospace;  /* 8-bit style! */
}
```

Popular retro fonts:
- Press Start 2P (8-bit gaming)
- VT323 (terminal style)
- Orbitron (futuristic)
- Audiowide (digital display)
- Bungee (bold display)

### Frequency Range

To change from FM to AM or custom range, edit `script.js`:

In `updateDisplay` and `tuningSlider` event listeners, change:
```javascript
// FM: 88-108
const frequency = 88 + (percentage / 100) * 20;

// AM: 530-1700 (example)
const frequency = 530 + (percentage / 100) * 1170;
```

## 🌈 Theme Presets

### Cyberpunk Theme
```css
/* Purple/pink/cyan */
.radio-title { color: #ff00ff; }
.frequency-text { color: #00ffff; }
.station-name { color: #ff0080; }
.background { background: linear-gradient(135deg, #0a0a1a 0%, #1a0a2a 50%, #0a0a1a 100%); }
```

### Sunset Theme
```css
/* Orange/red/yellow */
.radio-title { color: #ff6600; }
.frequency-text { color: #ffaa00; }
.station-name { color: #ff3300; }
.background { background: linear-gradient(135deg, #1a0a00 0%, #2a1505 50%, #1a0a00 100%); }
```

### Ocean Theme
```css
/* Blue/teal/cyan */
.radio-title { color: #00aaff; }
.frequency-text { color: #00ffff; }
.station-name { color: #0088ff; }
.background { background: linear-gradient(135deg, #001a2a 0%, #002a3a 50%, #001a2a 100%); }
```

### Neon Green Theme
```css
/* Matrix-style green */
.radio-title { color: #00ff00; }
.frequency-text { color: #00ff88; }
.station-name { color: #88ff00; }
.background { background: linear-gradient(135deg, #001a00 0%, #002a00 50%, #001a00 100%); }
```

## 📱 Mobile Responsiveness

The radio is already responsive, but you can adjust breakpoints in `style.css`:

```css
@media (max-width: 768px) {
    .radio-body {
        width: 95%;
        padding: 20px;
    }
    /* Adjust other elements as needed */
}
```

## 🎵 Advanced: Dynamic Playlists

Create stations that shuffle songs:

```javascript
// In loadStation function, add this for random playback:
if (station.type === 'music') {
    // Random song selection
    const randomIndex = Math.floor(Math.random() * station.songs.length);
    station.currentSong = randomIndex;
    
    const currentSong = station.songs[station.currentSong];
    // ... rest of code
}
```

## 💡 Tips

1. **Test After Each Change**: Make small changes and test in browser
2. **Use Browser DevTools**: Press F12 to inspect and test CSS changes live
3. **Keep Backups**: Save a copy of your original files before customizing
4. **Comment Your Changes**: Add comments in code to remember what you changed

## 🎨 Share Your Custom Theme!

Customized your radio with a cool theme? Share it with others!

---

**Have fun making the radio your own!** 🎵✨
