# 🎙️ DJ Commentary Recording Guide

## What You Have
I've created 12 commentary scripts in the `commentary/` folder with interesting background information about these songs:
- Take Me to Church
- I See Fire
- On Melancholy Hill
- Dusk Till Dawn
- Youth
- Back To You
- Shrike
- Double Take
- 3 Nights
- Swim
- Flaws
- 8 Letters

## How to Convert Text to Audio

### Option 1: Text-to-Speech (TTS) - Easiest
**Recommended Services:**
1. **ElevenLabs** (https://elevenlabs.io/) - Best quality, natural voices
   - Free tier: 10,000 characters/month
   - Choose a deep, radio DJ-style voice
   - Download as MP3

2. **Play.ht** (https://play.ht/) - Good variety of voices
   - Free tier available
   - Multiple voice styles

3. **Windows Built-in (Free)**
   - Open PowerShell in the `commentary/` folder
   - Run this for each file:
   ```powershell
   Add-Type -AssemblyName System.Speech
   $synthesizer = New-Object System.Speech.Synthesis.SpeechSynthesizer
   $synthesizer.SelectVoice("Microsoft David Desktop")  # Male voice
   $text = Get-Content "take_me_to_church_intro.txt" -Raw
   $synthesizer.SetOutputToWaveFile("take_me_to_church_intro.wav")
   $synthesizer.Speak($text)
   $synthesizer.Dispose()
   ```
   - Then convert WAV to MP3 using online converter or ffmpeg

### Option 2: Record Yourself - Most Authentic
**What You Need:**
- Microphone (phone mic works!)
- Recording software:
  - **Audacity** (free, recommended)
  - **Voice Recorder** (Windows built-in)
  - Your phone's voice recorder app

**Steps:**
1. Open the `.txt` file
2. Read in your best radio DJ voice (deep, smooth, conversational)
3. Add personality! Pause between sentences, vary your tone
4. Save as MP3 with the same name (replace `.txt` with `.mp3`)

**Pro Tips:**
- Record in a quiet room
- Speak clearly but naturally
- Add slight enthusiasm when mentioning song facts
- Don't sound like you're reading—sound like you're talking to a friend
- Record 2-3 takes and pick the best one

### Option 3: AI Voice Cloning
Use your own voice:
1. **Descript** (https://www.descript.com/) - Clone your voice
2. Record 10 minutes of yourself talking
3. AI generates speech in YOUR voice from text

## File Naming Convention
Convert these `.txt` files to `.mp3`:
- `take_me_to_church_intro.txt` → `take_me_to_church_intro.mp3`
- `i_see_fire_intro.txt` → `i_see_fire_intro.mp3`
- etc.

## After Recording
1. Save all MP3 files in the `commentary/` folder
2. They'll automatically play before the songs (configured in script.js)
3. Refresh your browser (Ctrl+Shift+R) to test

## Quick Quality Check
✅ Clear audio (no background noise)
✅ Natural pacing (not too fast/slow)
✅ Sounds human (conversational, not robotic)
✅ Around 30-45 seconds long
✅ MP3 format
✅ Saved in `commentary/` folder with correct filename

## Optional: Adding More Commentary
Want to add commentary for other songs? Follow this format:

```
You're listening to [Station Name]. Coming up next is "[Song Title]" by [Artist]. [2-3 sentences about the song's history, creation story, or interesting facts]. Here's [Artist] with "[Song Title]".
```

Save as `[song_filename_without_extension]_intro.txt` or `_intro.mp3`.
