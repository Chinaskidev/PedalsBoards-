# 🎸 Virtual Shoegaze Pedalboard

A web-based guitar effects processor designed for **Shoegaze** and **Dreampop** tones, built with React and Tone.js.

![Shoegaze Pedalboard](https://img.shields.io/badge/Status-Beta-yellow) ![License](https://img.shields.io/badge/License-MIT-blue)

## 🌊 Features

### Effects Chain
- **FUZZ WALL** - Distortion/Fuzz pedal for creating the signature "wall of sound"
- **ECHO HAZE** - Feedback Delay for atmospheric echoes
- **ETHEREAL** - Reverb for spacious, dreamy textures

### Technology Stack
- **React** - Component-based UI architecture
- **Tone.js** - Professional-grade Web Audio API wrapper
- **Vite** - Fast build tool and dev server

### UI Features
- Interactive rotary knobs (drag to adjust)
- Visual bypass switches with LED indicators
- Real-time parameter control
- Microphone/Line input support

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn
- A guitar interface or microphone

### Installation

```bash
# Clone or navigate to the project
cd v2-react

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🎛️ Usage

1. **Click "ENTER THE VOID"** to initialize the audio engine
2. **Grant microphone permissions** when prompted
3. **Adjust knobs** by clicking and dragging vertically
4. **Toggle effects** by clicking the footswitches
5. **Experiment** with stacking effects for maximum atmosphere

### Recommended Settings for Shoegaze

**Classic My Bloody Valentine:**
- Distortion: Drive 7-8, Tone 2000Hz
- Delay: Time 0.4s, Feedback 0.6
- Reverb: Decay 5s, Mix 0.7

**Slowdive Ambient:**
- Distortion: Drive 3-4, Tone 3500Hz
- Delay: Time 0.6s, Feedback 0.8
- Reverb: Decay 8s, Mix 0.9

## 📁 Project Structure

```
v2-react/
├── src/
│   ├── components/
│   │   ├── Pedal.jsx       # Generic pedal enclosure
│   │   ├── Knob.jsx        # Rotary control component
│   │   ├── Pedal.css
│   │   └── Knob.css
│   ├── context/
│   │   └── AudioContext.jsx # Tone.js audio engine
│   ├── App.jsx              # Main pedalboard layout
│   ├── App.css
│   └── main.jsx             # React entry point
├── package.json
└── vite.config.js
```

## 🔧 Technical Details

### Audio Signal Chain
```
Input (Mic/Line) → Distortion → Delay → Reverb → Output
```

### Tone.js Nodes Used
- `Tone.Distortion` - Waveshaping distortion
- `Tone.FeedbackDelay` - Delay with feedback loop
- `Tone.Reverb` - Convolution reverb
- `Tone.UserMedia` - Microphone input

## 🛠️ Development Roadmap

- [x] Core effects (Distortion, Delay, Reverb)
- [x] React component architecture
- [x] Interactive knob controls
- [ ] Looper pedal (Sound-on-sound recording)
- [ ] Audio recorder (Download performances)
- [ ] MIDI controller support
- [ ] Preset system
- [ ] Visual waveform analyzer

## 🎨 Legacy Version

The original vanilla HTML/CSS/JS version is available in the parent directory (`../index.html`). It uses raw Web Audio API instead of Tone.js.

## 📝 License

MIT License - Feel free to use this for your own shoegaze projects!

## 🤘 Credits

Inspired by the sounds of:
- My Bloody Valentine
- Slowdive
- Ride
- Lush
- Cocteau Twins

---

**Note**: For best results, use headphones or studio monitors. Built with ❤️ for the shoegaze community.
