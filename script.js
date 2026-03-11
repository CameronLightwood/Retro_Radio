// Retro Radio - GTA Style Application
// Main JavaScript

class RetroRadio {
    constructor() {
        // DOM Elements
        this.staticNoise = document.getElementById('staticNoise');
        this.frequencyDisplay = document.getElementById('frequencyDisplay');
        this.stationName = document.getElementById('stationName');
        this.nowPlaying = document.getElementById('nowPlaying');
        this.tuningIndicator = document.getElementById('tuningIndicator');
        this.tuningSlider = document.getElementById('tuningSlider');
        this.powerBtn = document.getElementById('powerBtn');
        this.powerLabel = document.getElementById('powerLabel');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.volumeDisplay = document.getElementById('volumeDisplay');
        this.stationButtons = document.getElementById('stationButtons');
        this.currentTime = document.getElementById('currentTime');
        this.totalTime = document.getElementById('totalTime');
        this.progressFill = document.getElementById('progressFill');
        
        // Sound effects
        this.clickSound = document.getElementById('clickSound');
        this.turnSound = document.getElementById('turnSound');
        this.ledIndicator = document.getElementById('ledIndicator');
        this.displayScreen = document.querySelector('.display-screen');
        
        // Create Audio Context for generating click sound
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // State
        this.currentStationIndex = 0;
        this.isPoweredOn = false;
        this.isTuning = false;
        this.volume = 0.7;
        this.stationsStarted = false; // Track if stations have been started
        
        // Each station will have its own audio player running in background
        this.stationAudioPlayers = [];
        
        // Define radio stations with your music collection
        this.stations = [
            {
                name: "INDIE WAVES",
                frequency: 88.5,
                type: "music",
                songs: [
                    {
                        title: "I See Fire - Ed Sheeran",
                        commentary: "commentary/i_see_fire_intro.mp3",
                        song: "songs/I See Fire.mp3",
                        duration: 300
                    },
                    {
                        title: "On Melancholy Hill - Gorillaz",
                        commentary: "commentary/on_melancholy_hill_intro.mp3",
                        song: "songs/On Melancholy Hill.mp3",
                        duration: 234
                    },
                    {
                        title: "Shrike - Hozier",
                        commentary: "commentary/shrike_intro.mp3",
                        song: "songs/Shrike.mp3",
                        duration: 224
                    },
                    {
                        title: "Flaws - Johnny Orlando",
                        commentary: "commentary/flaws_intro.mp3",
                        song: "songs/Flaws.mp3",
                        duration: 221
                    },
                    {
                        title: "Running Down a Dream - Tom Petty",
                        song: "songs/Running Down a Dream.mp3",
                        duration: 270
                    },
                    {
                        title: "Slide - Chase Atlantic",
                        commentary: "commentary/slide_intro.mp3",
                        song: "songs/Slide.mp3",
                        duration: 224
                    },
                    {
                        title: "I Miss You, I'm Sorry - Gracie Abrams",
                        commentary: "commentary/i_miss_you_intro.mp3",
                        song: "songs/I MIss You, I'm Sorry.mp3",
                        duration: 194
                    },
                    {
                        title: "Bloom - The Paper Kites",
                        commentary: "commentary/bloom_intro.mp3",
                        song: "songs/Bloom.mp3",
                        duration: 240
                    }
                ],
                currentSong: 0,
                dj: "Alex Rivera"
            },
            {
                name: "CHILL VIBES",
                frequency: 92.3,
                type: "music",
                songs: [
                    {
                        title: "Dusk Till Dawn - Zayn ft. Sia",
                        commentary: "commentary/dusk_till_dawn_intro.mp3",
                        song: "songs/Dusk Till Dawn.mp3",
                        duration: 239
                    },
                    {
                        title: "Youth - Troye Sivan",
                        commentary: "commentary/youth_intro.mp3",
                        song: "songs/Youth.mp3",
                        duration: 260
                    },
                    {
                        title: "Back To You - Selena Gomez",
                        commentary: "commentary/back_to_you_intro.mp3",
                        song: "songs/Back To You.mp3",
                        duration: 208
                    },
                    {
                        title: "8 Letters - Why Don't We",
                        commentary: "commentary/8_letters_intro.mp3",
                        song: "songs/8 Letters.mp3",
                        duration: 188
                    },
                    {
                        title: "Daydream By Design- Gaby Moreno",
                        commentary: "commentary/daydream_intro.mp3",
                        song: "songs/Daydream.mp3",
                        duration: 240
                    },
                    {
                        title: "Heaven and Back - Chase Atlantic",
                        commentary: "commentary/heaven_and_back_intro.mp3",
                        song: "songs/Heaven and back.mp3",
                        duration: 237
                    },
                    {
                        title: "Slow Down - Chase Atlantic",
                        commentary: "commentary/slow_down_intro.mp3",
                        song: "songs/Slow Down.mp3",
                        duration: 226
                    },
                    {
                        title: "Hard Sometimes - Ruel",
                        commentary: "commentary/hard_sometimes_intro.mp3",
                        song: "songs/Hard Sometimes.mp3",
                        duration: 195
                    },
                    {
                        title: "Youth Acoustic - Troye Sivan",
                        song: "songs/Youth Acoustic.mp3",
                        duration: 240
                    }
                ],
                currentSong: 0,
                dj: "Luna Dreams"
            },
            {
                name: "POP STATION",
                frequency: 96.7,
                type: "music",
                songs: [
                    {
                        title: "3 Nights - Dominic Fike",
                        commentary: "commentary/3_nights_intro.mp3",
                        song: "songs/3 Nights.mp3",
                        duration: 154
                    },
                    {
                        title: "Double Take - Dhruv",
                        commentary: "commentary/double_take_intro.mp3",
                        song: "songs/Double Take.mp3",
                        duration: 163
                    },
                    {
                        title: "Friends - Chase Atlantic",
                        commentary: "commentary/friends_intro.mp3",
                        song: "songs/Friends.mp3",
                        duration: 224
                    },
                    {
                        title: "Honest - Jojo",
                        commentary: "commentary/honest_intro.mp3",
                        song: "songs/Honest.mp3",
                        duration: 197
                    },
                    {
                        title: "Into It - Chase Atlantic",
                        commentary: "commentary/into_it_intro.mp3",
                        song: "songs/Into It.mp3",
                        duration: 223
                    },
                    {
                        title: "Takeaway - The Chainsmokers ft. Illenium & Lennon Stella",
                        commentary: "commentary/takeaway_intro.mp3",
                        song: "songs/Takeaway.mp3",
                        duration: 210
                    },
                    {
                        title: "Why Stop Now - Chase Atlantic",
                        commentary: "commentary/why_stop_now_intro.mp3",
                        song: "songs/Why Stop Now.mp3",
                        duration: 224
                    },
                    {
                        title: "Right Here - Chase Atlantic",
                        commentary: "commentary/right_here_intro.mp3",
                        song: "songs/Right Here.mp3",
                        duration: 240
                    },
                    {
                        title: "21 - Gracie Abrams",
                        commentary: "commentary/21_intro.mp3",
                        song: "songs/21.mp3",
                        duration: 187
                    }
                ],
                currentSong: 0,
                dj: "Max Voltage"
            },
            {
                name: "NIGHT DRIVE FM",
                frequency: 100.1,
                type: "music",
                songs: [
                    {
                        title: "Lasting Lover - Sigala ft. James Arthur",
                        commentary: "commentary/lasting_lover_intro.mp3",
                        song: "songs/Lasting Lover.mp3",
                        duration: 203
                    },
                    {
                        title: "Married in Vegas - The Vamps",
                        commentary: "commentary/married_in_vegas_intro.mp3",
                        song: "songs/Married in Vegas.mp3",
                        duration: 195
                    },
                    {
                        title: "Don't Keep Driving - The Paper Kites",
                        commentary: "commentary/dont_keep_driving_intro.mp3",
                        song: "songs/Don't Keep Driving.mp3",
                        duration: 240
                    },
                    {
                        title: "Flares - The Script",
                        commentary: "commentary/flares_intro.mp3",
                        song: "songs/Flares.mp3",
                        duration: 228
                    },
                    {
                        title: "Swim - Chase Atlantic",
                        commentary: "commentary/swim_intro.mp3",
                        song: "songs/Swim.mp3",
                        duration: 249
                    },
                    {
                        title: "A Summer Place",
                        commentary: "commentary/ternas_intro.mp3",
                        song: "songs/Ternas.mp3",
                        duration: 240
                    },
                    {
                        title: "Thousand Faces - The Vamps",
                        commentary: "commentary/thousand_faces_intro.mp3",
                        song: "songs/Thousand Faces.mp3",
                        duration: 201
                    },
                    {
                        title: "When It Hurts You - The Paper Kites",
                        commentary: "commentary/when_it_hurts_you_intro.mp3",
                        song: "songs/When It Hurts You.mp3",
                        duration: 240
                    }
                ],
                currentSong: 0,
                dj: "Midnight Mike",
                recentlyPlayed: [] // Track last 5 songs to avoid repetition
            }
        ];
        
        this.init();
    }
    
    async init() {
        console.log("🎵 Initializing Retro Radio...");
        
        // Initialize Text-to-Speech voices
        this.initializeTTS();
        
        if (this.staticNoise) {
            this.staticNoise.volume = 0;
        }
        
        // Disable tuning slider (digital radio - use presets only)
        this.tuningSlider.disabled = true;
        this.tuningSlider.style.pointerEvents = 'none';
        this.tuningSlider.style.opacity = '0.6';
        
        // Create audio player for each station
        this.stations.forEach((station, index) => {
            const audio = new Audio();
            audio.volume = this.volume;
            audio.loop = false;
            
            // Add recently played tracking
            station.recentlyPlayed = [];
            station.isPlaying = false; // Track if station is currently playing
            
            // When song ends, play next song automatically (only if this is current station)
            audio.onended = () => {
                if (index === this.currentStationIndex && this.isPoweredOn) {
                    this.playNextSongForStation(index);
                }
            };
            
            // Handle errors
            audio.onerror = () => {
                console.warn(`⚠️ Audio error on station ${index}`);
                if (index === this.currentStationIndex && this.isPoweredOn) {
                    setTimeout(() => this.playNextSongForStation(index), 2000);
                }
            };
            
            this.stationAudioPlayers.push(audio);
        });
        
        // Create station buttons
        this.createStationButtons();
        
        // DON'T start stations yet - wait for user interaction (browser autoplay policy)
        // this.startAllStations();
        
        // Display current station
        this.changeStation(0, false);
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Start display update loop
        this.updateDisplay();
        
        console.log("✅ Radio initialized successfully!");
    }
    
    initializeTTS() {
        // Load voices for Text-to-Speech
        if ('speechSynthesis' in window) {
            // Voices need to be loaded first
            speechSynthesis.getVoices();
            
            // Chrome loads voices async
            if (speechSynthesis.onvoiceschanged !== undefined) {
                speechSynthesis.onvoiceschanged = () => {
                    const voices = speechSynthesis.getVoices();
                    console.log(`🎙️ Loaded ${voices.length} TTS voices`);
                };
            }
        } else {
            console.warn('⚠️ Text-to-Speech not supported in this browser');
        }
    }
    
    startCurrentStation() {
        // Start only the current station (simulates tuning into already-broadcasting radio)
        this.playNextSongForStation(this.currentStationIndex, true);
    }
    
    getNextSong(stationIndex) {
        const station = this.stations[stationIndex];
        const availableSongs = station.songs.length;
        
        // If we have recently played songs, avoid them
        let nextSongIndex;
        let attempts = 0;
        const maxAttempts = availableSongs * 2;
        
        do {
            nextSongIndex = Math.floor(Math.random() * availableSongs);
            attempts++;
        } while (
            station.recentlyPlayed.includes(nextSongIndex) && 
            attempts < maxAttempts &&
            station.recentlyPlayed.length < availableSongs
        );
        
        // Update recently played (keep last 5 songs)
        station.recentlyPlayed.push(nextSongIndex);
        if (station.recentlyPlayed.length > Math.min(5, Math.floor(availableSongs / 2))) {
            station.recentlyPlayed.shift();
        }
        
        return nextSongIndex;
    }
    
    playNextSongForStation(stationIndex, isFirstLoad = false) {
        const station = this.stations[stationIndex];
        const audio = this.stationAudioPlayers[stationIndex];
        
        // Get next song (random, but avoid recently played)
        const nextSongIndex = this.getNextSong(stationIndex);
        station.currentSong = nextSongIndex;
        const songData = station.songs[nextSongIndex];
        
        console.log(`🎵 Station ${stationIndex} (${station.name}): ${songData.title}`);
        
        // When first tuning in, skip commentary (you're joining mid-broadcast)
        if (isFirstLoad) {
            this.loadAndPlaySong(stationIndex, true);
            return;
        }
        
        // Between songs: 70% chance to play commentary
        const shouldPlayCommentary = songData.commentary && Math.random() > 0.3;
        
        if (shouldPlayCommentary) {
            // Brief pause before commentary (simulate radio station timing)
            setTimeout(() => {
                this.playCommentaryForStation(stationIndex, () => {
                    this.loadAndPlaySong(stationIndex, false);
                });
            }, 800); // 0.8 second pause
        } else {
            // Brief pause before next song (simulate radio station timing)
            setTimeout(() => {
                this.loadAndPlaySong(stationIndex, false);
            }, 1200); // 1.2 second pause
        }
    }
    
    playCommentaryForStation(stationIndex, callback) {
        const station = this.stations[stationIndex];
        const audio = this.stationAudioPlayers[stationIndex];
        const songData = station.songs[station.currentSong];
        
        // Only play commentary if this is the current station and radio is on
        if (stationIndex !== this.currentStationIndex || !this.isPoweredOn) {
            callback();
            return;
        }
        
        if (!songData.commentary) {
            callback();
            return;
        }
        
        // Extract commentary key from path (e.g., "commentary/take_me_to_church_intro.mp3" -> "take_me_to_church")
        const commentaryPath = songData.commentary;
        const commentaryKey = commentaryPath
            .split('/')[1]  // Get filename
            .replace('_intro.mp3', '');  // Remove suffix
        
        // Get commentary text from COMMENTARY_TEXT
        const commentaryText = window.COMMENTARY_TEXT?.[commentaryKey];
        
        if (!commentaryText) {
            console.warn(`⚠️ Commentary text not found for: ${commentaryKey}`);
            callback();
            return;
        }
        
        // Select random variation if multiple exist
        const commentary = Array.isArray(commentaryText) 
            ? commentaryText[Math.floor(Math.random() * commentaryText.length)]
            : commentaryText;
        
        // Use Web Speech API to speak the commentary
        const utterance = new SpeechSynthesisUtterance(commentary);
        
        // Configure voice settings for suave, charming delivery
        utterance.rate = 0.9;  // Slightly slower, more deliberate
        utterance.pitch = 0.85;  // Lower pitch for deeper, smoother voice
        utterance.volume = Math.min(1.0, audio.volume * 1.5);  // Match station volume (boost slightly)
        
        // Try to use a suave, smooth voice (prefer US/UK male voices)
        const voices = speechSynthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            (voice.lang.includes('en-US') || voice.lang.includes('en-GB')) &&
            (voice.name.includes('Male') ||
             voice.name.includes('David') || 
             voice.name.includes('Mark') ||
             voice.name.includes('Daniel') ||
             voice.name.includes('James') ||
             voice.name.includes('Ryan'))
        ) || voices.find(voice => 
            voice.name.includes('Male')
        );
        
        if (preferredVoice) {
            utterance.voice = preferredVoice;
            console.log(`🎙️ Using voice: ${preferredVoice.name}`);
        }
        
        utterance.onend = () => {
            console.log(`✅ Finished commentary for: ${commentaryKey}`);
            callback();
        };
        
        utterance.onerror = (error) => {
            console.warn(`⚠️ Commentary speech error:`, error);
            callback();
        };
        
        console.log(`🎙️ Playing commentary: ${commentaryKey}`);
        speechSynthesis.speak(utterance);
    }
    
    loadAndPlaySong(stationIndex, startRandom = false) {
        const station = this.stations[stationIndex];
        const audio = this.stationAudioPlayers[stationIndex];
        const songData = station.songs[station.currentSong];
        
        audio.src = songData.song;
        
        audio.onloadedmetadata = () => {
            if (startRandom && audio.duration > 30) {
                // Start at random position (skip first and last 10% of song)
                const minStart = audio.duration * 0.1;
                const maxStart = audio.duration * 0.9;
                audio.currentTime = minStart + Math.random() * (maxStart - minStart);
            }
            
            // Only play if this is the current station and radio is on
            if (stationIndex === this.currentStationIndex && this.isPoweredOn) {
                audio.play().catch(err => {
                    console.warn(`Cannot play ${songData.song}:`, err);
                });
                station.isPlaying = true;
            }
        };
        
        audio.load();
    }
        
    playSound(soundElement) {
        if (soundElement) {
            soundElement.currentTime = 0;
            soundElement.volume = 0.3;
            soundElement.play().catch(() => {});
        }
    }
    
    generateClickSound() {
        // Generate a mechanical click sound
        const duration = 0.05;
        const sampleRate = this.audioContext.sampleRate;
        const buffer = this.audioContext.createBuffer(1, duration * sampleRate, sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < buffer.length; i++) {
            const t = i / sampleRate;
            // Sharp mechanical click
            data[i] = Math.sin(2 * Math.PI * 2000 * t) * Math.exp(-t * 100);
        }
        
        return buffer;
    }
    
    playPowerClickSound() {
        const source = this.audioContext.createBufferSource();
        const gainNode = this.audioContext.createGain();
        
        source.buffer = this.generateClickSound();
        gainNode.gain.value = 0.4;
        
        source.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        source.start(0);
    }
    
    createStationButtons() {
        this.stationButtons.innerHTML = '';
        
        this.stations.forEach((station, index) => {
            const btn = document.createElement('button');
            btn.className = 'station-btn';
            btn.innerHTML = `
                <div style="font-weight: bold; margin-bottom: 4px;">${station.frequency} FM</div>
                <div style="font-size: 0.85em;">${station.name}</div>
            `;
            btn.onclick = () => {
                this.playSound(this.clickSound);
                this.changeStation(index);
            };
            
            if (index === this.currentStationIndex) {
                btn.classList.add('active');
            }
            
            this.stationButtons.appendChild(btn);
        });
    }
    
    changeStation(index, withTuning = true) {
        // Validate index
        if (index < 0) index = this.stations.length - 1;
        if (index >= this.stations.length) index = 0;
        
        console.log(`📻 Tuning to station ${index + 1}: ${this.stations[index].name}`);
        
        // Pause old station
        const oldStation = this.stations[this.currentStationIndex];
        const oldAudio = this.stationAudioPlayers[this.currentStationIndex];
        if (oldStation.isPlaying) {
            oldAudio.pause();
            oldStation.isPlaying = false;
        }
        
        // Simulate tuning effect
        if (withTuning) {
            this.playTuningEffect();
        }
        
        // Update current station
        this.currentStationIndex = index;
        
        // Start new station if radio is on
        if (this.isPoweredOn) {
            setTimeout(() => {
                const newStation = this.stations[index];
                const newAudio = this.stationAudioPlayers[index];
                
                // If station hasn't started yet, start it at random position
                if (!newStation.isPlaying && newAudio.src) {
                    newAudio.play().catch(err => console.warn('Play error:', err));
                    newStation.isPlaying = true;
                } else if (!newAudio.src) {
                    // Never been played before, start fresh
                    this.playNextSongForStation(index, true);
                }
            }, withTuning ? 800 : 0);
        }
        
        // Update display and station buttons
        this.createStationButtons();
    }
    
    updateDisplay() {
        // Update display continuously with current station info
        const station = this.stations[this.currentStationIndex];
        const audio = this.stationAudioPlayers[this.currentStationIndex];
        const songData = station.songs[station.currentSong];
        
        // Update frequency and station name
        this.frequencyDisplay.textContent = station.frequency.toFixed(1);
        this.stationName.textContent = station.name;
        
        // Update tuning slider position
        const position = ((station.frequency - 88) / (108 - 88)) * 100;
        this.tuningSlider.value = position;
        this.updateTuningIndicator(position);
        
        // Update now playing
        this.nowPlaying.textContent = `♫ ${songData.title}`;
        
        // Update time display and progress bar
        if (audio.duration) {
            const currentMinutes = Math.floor(audio.currentTime / 60);
            const currentSeconds = Math.floor(audio.currentTime % 60);
            const totalMinutes = Math.floor(audio.duration / 60);
            const totalSeconds = Math.floor(audio.duration % 60);
            
            this.currentTime.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
            this.totalTime.textContent = `${totalMinutes}:${totalSeconds.toString().padStart(2, '0')}`;
            
            const progress = (audio.currentTime / audio.duration) * 100;
            this.progressFill.style.width = `${progress}%`;
        }
        
        // Continue updating
        requestAnimationFrame(() => this.updateDisplay());
    }
    
    togglePower() {
        this.playPowerClickSound();
        this.isPoweredOn = this.powerBtn.checked;
        
        if (this.isPoweredOn) {
            this.powerLabel.textContent = 'ON';
            this.powerLabel.classList.add('powered-on');
            this.ledIndicator.classList.add('powered-on');
            this.displayScreen.classList.add('powered-on');
            
            // Start current station on first power-on (user interaction allows autoplay)
            if (!this.stationsStarted) {
                console.log("🎵 Starting radio...");
                this.startCurrentStation();
                this.stationsStarted = true;
            } else {
                // Resume current station
                const currentStation = this.stations[this.currentStationIndex];
                const currentAudio = this.stationAudioPlayers[this.currentStationIndex];
                if (!currentStation.isPlaying && currentAudio.src) {
                    currentAudio.play().catch(err => console.warn('Play error:', err));
                    currentStation.isPlaying = true;
                }
            }
            console.log("📻 Radio ON");
        } else {
            this.powerLabel.textContent = 'OFF';
            this.powerLabel.classList.remove('powered-on');
            this.ledIndicator.classList.remove('powered-on');
            this.displayScreen.classList.remove('powered-on');
            // Pause current station
            const currentStation = this.stations[this.currentStationIndex];
            const currentAudio = this.stationAudioPlayers[this.currentStationIndex];
            if (currentStation.isPlaying) {
                currentAudio.pause();
                currentStation.isPlaying = false;
            }
            // Cancel any ongoing commentary speech
            if (speechSynthesis.speaking) {
                speechSynthesis.cancel();
            }
            console.log("📻 Radio OFF");
        }
    }
    
    playTuningEffect() {
        this.isTuning = true;
        
        // Add tuning class for visual effect
        document.querySelector('.display-screen').classList.add('tuning');
        
        // Play static noise briefly
        if (this.staticNoise) {
            this.staticNoise.volume = 0.1;
            this.staticNoise.play().catch(() => {});
            
            setTimeout(() => {
                this.staticNoise.volume = 0;
                this.staticNoise.pause();
            }, 600);
        }
        
        setTimeout(() => {
            document.querySelector('.display-screen').classList.remove('tuning');
            this.isTuning = false;
        }, 800);
    }
    
    updateTuningIndicator(percentage) {
        this.tuningIndicator.style.left = `${percentage}%`;
    }
    
    setVolume(value) {
        this.volume = value / 100;
        // Update volume for currently playing station if radio is on
        if (this.isPoweredOn) {
            this.stationAudioPlayers[this.currentStationIndex].volume = this.volume;
        }
        this.volumeDisplay.textContent = value;
    }
    
    nextStation() {
        this.playSound(this.clickSound);
        this.changeStation(this.currentStationIndex + 1);
    }
    
    previousStation() {
        this.playSound(this.clickSound);
        this.changeStation(this.currentStationIndex - 1);
    }
    
    randomStation() {
        this.playSound(this.clickSound);
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * this.stations.length);
        } while (newIndex === this.currentStationIndex && this.stations.length > 1);
        
        this.changeStation(newIndex);
    }
    
    setupEventListeners() {
        // Power button (checkbox)
        this.powerBtn.addEventListener('change', () => this.togglePower());
        
        // Next/Previous buttons
        document.getElementById('nextStation').addEventListener('click', () => this.nextStation());
        document.getElementById('prevStation').addEventListener('click', () => this.previousStation());
        
        // Random station button
        document.getElementById('randomStation').addEventListener('click', () => this.randomStation());
        
        // Volume slider
        this.volumeSlider.addEventListener('input', (e) => {
            this.playSound(this.turnSound);
            this.setVolume(e.target.value);
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Prevent default for our shortcuts
            if (['r', 'R', ' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) ||
                (e.key >= '1' && e.key <= '4')) {
                e.preventDefault();
            }
            
            switch(e.key) {
                case 'r':
                case 'R':
                    this.randomStation();
                    break;
                    
                case ' ':
                    this.powerBtn.checked = !this.powerBtn.checked;
                    this.togglePower();
                    break;
                    
                case 'ArrowLeft':
                    this.previousStation();
                    break;
                    
                case 'ArrowRight':
                    this.nextStation();
                    break;
                    
                case 'ArrowUp':
                    const newVolumeUp = Math.min(100, parseInt(this.volumeSlider.value) + 5);
                    this.volumeSlider.value = newVolumeUp;
                    this.setVolume(newVolumeUp);
                    break;
                    
                case 'ArrowDown':
                    const newVolumeDown = Math.max(0, parseInt(this.volumeSlider.value) - 5);
                    this.volumeSlider.value = newVolumeDown;
                    this.setVolume(newVolumeDown);
                    break;
                    
                default:
                    // Number keys 1-6 for quick station select
                    if (e.key >= '1' && e.key <= '4') {
                        const stationIndex = parseInt(e.key) - 1;
                        if (stationIndex < this.stations.length) {
                            this.changeStation(stationIndex);
                        }
                    }
                    break;
            }
        });
        
        console.log("✅ Event listeners configured");
    }
}

// Initialize radio when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.radio = new RetroRadio();
});
