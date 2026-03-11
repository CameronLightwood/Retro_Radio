# 🎵 Retro Radio - GTA Style

A retro-styled radio application inspired by Grand Theft Auto's iconic radio system, featuring multiple stations, classic rock music, DJ commentary, and real internet radio integration.

## ✨ Features

- **Retro Aesthetic**: Vintage radio design with CRT scanline effects, neon colors, and authentic radio UI
- **Multiple Stations**: 6 pre-configured stations including classic rock, highway tunes, and live internet radio
- **Classic Songs**: Stations featuring iconic tracks like:
  - 🎸 Free Bird - Lynyrd Skynyrd
  - 🎵 Running Down a Dream - Tom Petty
  - 🌌 Gravity - John Mayer
  - 🏨 Hotel California - Eagles
  - 👑 Bohemian Rhapsody - Queen
  - And more!
- **DJ Commentary**: Human-like radio commentary between songs (configurable)
- **Tuning Simulation**: Authentic radio tuning experience with static effects
- **Keyboard Shortcuts**: Full keyboard navigation support
- **Real Radio Integration**: Access to actual internet radio stations via Radio Browser API
- **Volume Control**: Smooth volume adjustment with visual feedback

## 🎮 Controls

### Keyboard Shortcuts
- **R** - Random station
- **←/→** - Previous/Next station
- **Space** - Play/Pause
- **↑/↓** - Volume up/down
- **1-6** - Quick station select

### Mouse Controls
- Click station buttons to switch
- Drag tuning dial to seek frequencies
- Click play/pause, next/previous buttons
- Adjust volume slider

## 📁 Project Structure

```
Radio/
├── index.html          # Main HTML structure
├── style.css           # Retro styling
├── script.js           # Radio functionality
├── README.md           # This file
├── audio/              # Audio files directory
│   └── static.mp3      # Tuning static sound (optional)
├── songs/              # Music files
│   ├── freebird.mp3
│   ├── running_down_a_dream.mp3
│   ├── gravity.mp3
│   ├── hotel_california.mp3
│   ├── bohemian_rhapsody.mp3
│   ├── stairway_to_heaven.mp3
│   ├── born_to_run.mp3
│   └── blackhole_sun.mp3
└── commentary/         # DJ commentary files
    ├── freebird_intro.mp3
    ├── running_intro.mp3
    ├── gravity_intro.mp3
    └── [other commentary files]
```

## 🚀 Setup Instructions

### 1. Basic Setup (No Audio Files)

Simply open `index.html` in a modern web browser. The radio will work with:
- Visual interface and controls
- Real internet radio stations (requires internet connection)
- All UI animations and effects

### 2. Full Setup (With Audio Files)

To enable the full GTA-style experience with songs and commentary:

#### A. Add Music Files

1. Create a `songs/` folder in the project directory
2. Add your music files with these exact names (or update `script.js` to match your files):
   - `freebird.mp3` - Free Bird by Lynyrd Skynyrd
   - `running_down_a_dream.mp3` - Running Down a Dream by Tom Petty
   - `gravity.mp3` - Gravity by John Mayer
   - `hotel_california.mp3` - Hotel California by Eagles
   - `bohemian_rhapsody.mp3` - Bohemian Rhapsody by Queen
   - `stairway_to_heaven.mp3` - Stairway to Heaven by Led Zeppelin
   - `born_to_run.mp3` - Born to Run by Bruce Springsteen
   - `blackhole_sun.mp3` - Black Hole Sun by Soundgarden

**Note**: You must provide your own legally obtained music files. This project does not include copyrighted music.

#### B. Add DJ Commentary (Optional)

For authentic GTA-style radio experience, add DJ commentary:

1. Create a `commentary/` folder
2. Record or generate natural-sounding DJ intros for each song
3. Save with names like:
   - `freebird_intro.mp3`
   - `running_intro.mp3`
   - `gravity_intro.mp3`
   - etc.

**Tips for Natural-Sounding Commentary:**
- Use a real microphone and person for best results
- Keep commentary short (5-15 seconds)
- Include DJ personality: "You're listening to Johnny Rawk on Rock Classics FM..."
- Add background radio ambience if desired
- Avoid robotic text-to-speech; use natural human voice or high-quality voice acting

**Alternative**: If you want to use AI voices:
- Use high-quality TTS services like ElevenLabs, Play.ht, or Murf.ai
- Choose natural-sounding voices with personality
- Add slight background radio static/compression for authenticity
- Edit with audio software to add radio effects

#### C. Add Static Sound Effect (Optional)

1. Create an `audio/` folder
2. Add `static.mp3` - a short radio static/tuning sound effect
3. This plays briefly when changing stations for authenticity

### 3. Customization

#### Adding Your Own Stations

Edit `script.js` and modify the `this.stations` array:

```javascript
{
    name: "YOUR STATION NAME",
    frequency: 95.5,
    type: "music", // or "real" for internet radio
    songs: [
        {
            title: "Song Title - Artist",
            commentary: "commentary/your_intro.mp3",
            song: "songs/your_song.mp3",
            duration: 240 // seconds
        }
    ],
    currentSong: 0,
    dj: "DJ Name"
}
```

#### Changing Frequencies

Adjust the `frequency` property for each station (88.0 - 108.0 FM range).

#### Adding More Songs

Add song objects to a station's `songs` array.

## 🌐 Internet Radio Integration

The app automatically fetches real radio stations from the Radio Browser API. No configuration needed! Just ensure you have an internet connection.

The "REAL FM" and "LOCAL STATIONS" will populate with actual streaming radio stations.

## 💾 Hosting / Deployment

### Local Development
Simply open `index.html` in your browser.

### Web Hosting
Upload all files to any web server:
- GitHub Pages
- Netlify
- Vercel
- Your own web server

**Important**: Due to CORS policies, audio files must be served from the same domain or a CORS-enabled server.

## 🎨 Customization

### Changing Colors

Edit `style.css` to customize the retro color scheme:
- `--primary-color`: Main accent color (default: #ff6b35)
- `--secondary-color`: Secondary accent (default: #00ffff)
- `--bg-color`: Background gradient colors

### Adjusting Animations

Modify animation speeds in `style.css`:
- `.scanlines animation`: CRT scanline speed
- `.led-indicator animation`: LED pulse speed
- `.speaker::before animation`: Speaker pulse effect

## 🐛 Troubleshooting

### Audio Won't Play
- Check browser console for errors
- Ensure audio files exist in correct folders
- Try clicking "Play" button (some browsers require user interaction)
- Check file paths are correct and case-sensitive
- Verify audio file formats (MP3 is most compatible)

### Real Radio Not Working
- Check internet connection
- Some radio streams may be geo-restricted
- Try different stations if one fails
- Check browser console for API errors

### Keyboard Shortcuts Not Working
- Click anywhere on the page first to focus the window
- Check if another extension is intercepting keys
- Try refreshing the page

### Static Sound Missing
- This is optional - the app works without it
- Ensure `audio/static.mp3` exists
- Check browser console for loading errors

## 🎯 Browser Compatibility

Tested and working on:
- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

Requires modern browser with HTML5 audio support.

## 📝 Legal Notice

This project is a radio player interface. Users must provide their own:
- Music files (legally obtained)
- Commentary recordings
- Sound effects

Do not distribute copyrighted content without permission.

## 🤝 Contributing

Feel free to:
- Add more station presets
- Improve the retro styling
- Add new features (visualizer, equalizer, etc.)
- Enhance DJ commentary system

## 📜 License

This project is provided as-is for educational and personal use.

## 🎵 Enjoy Your Retro Radio Experience!

Rock on! 🎸🎶

---
*Built with passion for retro gaming and classic rock music.*
