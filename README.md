# 📚 Vocabulary Learning Web App

A modern, interactive web application for learning vocabulary with two engaging learning modes. Features a sleek red, white, and black theme with Google Sans typography and built-in text-to-speech pronunciation.

![Theme](https://img.shields.io/badge/Theme-Red%20%7C%20White%20%7C%20Black-dc0000)
![Font](https://img.shields.io/badge/Font-Google%20Sans-4285F4)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎯 Two Learning Modes

#### ✍️ Writing Mode
- Type the word given its meaning
- Instant feedback on correctness
- Wrong answers automatically added back to practice queue

#### 🎲 Multiple Choice Mode
- Select the correct meaning from 4 options
- Visual feedback with color-coded answers
- Smart randomization of options

### 🔊 Text-to-Speech
- **Speaker button (🔊)** appears after each answer
- Click to hear the correct pronunciation
- Helps with learning proper word pronunciation
- Uses browser's built-in speech synthesis

### 📊 Progress Tracking
- Visual progress bar showing completion
- Real-time counter of remaining words
- Tracks unique words vs total repetitions

### ⚙️ Customizable Settings
- **Repetitions**: Choose 1x to 5x practice per word
- **Custom Vocabulary**: Upload your own CSV files
- **Default Dataset**: Pre-loaded with 27 words from camp_2026_1000

### 🎨 Modern Design
- **Google Sans** font throughout
- **Red, White & Black** color scheme
- Responsive design for all screen sizes
- Smooth animations and transitions
- Dark theme for comfortable learning

## 🚀 Quick Start

### Option 1: Direct Use (Easiest)
1. Download or clone this repository
2. Navigate to the folder
3. **Double-click `index.html`**
4. Start learning! 🎉

### Option 2: Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Then open: http://localhost:8000
```

## 📁 Project Structure

```
vocabulary-learning-app/
├── index.html          # Main application page
├── style.css           # Styling with Google Sans & red/black theme
├── script.js           # Learning logic & text-to-speech
├── learning.py         # Original Python implementation
├── vocab/              # Vocabulary files directory
│   ├── camp_2026_1000  # Default vocabulary file
│   └── dict*.csv       # Additional vocabulary files
└── README.md           # This file
```

## 📖 How to Use

### Starting the App
1. Open `index.html` in your web browser
2. Choose your preferred learning mode
3. Set the number of repetitions (default: 3x)
4. Optionally upload a custom vocabulary file
5. Click a mode button to start learning

### Writing Mode
1. Read the meaning and word type
2. Type the correct word
3. Press **Enter** or click **Submit**
4. Click **🔊** to hear pronunciation
5. Continue until all words are mastered

### Multiple Choice Mode
1. Read the word shown
2. Select the correct meaning from 4 options
3. Get instant visual feedback
4. Click **🔊** to hear pronunciation
5. Progress automatically to next word

## 📝 Vocabulary File Format

Upload custom vocabulary files in CSV format with semicolon (`;`) delimiter:

```csv
index;word;type;meaning;usage
1;repercussion;noun;the effect that an action has on something;The <> was significant.
2;brim;verb;to be completely full of something;The cup <> with milk.
```

### Required Columns
- `index`: Sequential number
- `word`: The vocabulary word
- `type`: Part of speech (noun, verb, adj, adv, phrase, etc.)
- `meaning`: Definition of the word
- `usage`: Example sentence (use `<>` as placeholder for the word)

## 🎨 Design Specifications

### Color Palette
- **Primary Red**: `#dc0000`
- **Dark Red**: `#a00000`
- **Black**: `#000000`
- **Dark Gray**: `#1a1a1a`
- **White**: `#ffffff`

### Typography
- **Font Family**: Google Sans, Product Sans, sans-serif
- **Weights**: 400 (Regular), 500 (Medium), 700 (Bold)

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, transitions, and flexbox/grid
- **Vanilla JavaScript**: No dependencies required
- **Web Speech API**: Text-to-speech functionality

### Browser Compatibility
- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

**Note**: Text-to-speech requires a modern browser with Web Speech API support.

## 🎓 Learning Tips

1. **Start with Writing Mode** - More challenging, better retention
2. **Use Multiple Choice** - For quick review or warm-up
3. **Listen to Pronunciation** - Click 🔊 every time to reinforce learning
4. **Increase Repetitions** - Set to 4x or 5x for difficult words
5. **Review Usage Examples** - Shown after each answer for context

## 🔄 From Python to Web

This web app is a modern reimplementation of the original Python script (`learning.py`), offering:
- ✅ No installation required
- ✅ Cross-platform compatibility
- ✅ Better user interface
- ✅ Text-to-speech pronunciation
- ✅ Visual progress tracking
- ✅ Responsive design

## 📊 Statistics

- **Default Vocabulary**: 27 words
- **Learning Modes**: 2
- **Customization Options**: Repetitions (1-5x), Custom files
- **Languages Supported**: English (pronunciation)

## 🤝 Contributing

Feel free to fork this project and submit pull requests for:
- Additional learning modes
- More vocabulary files
- UI/UX improvements
- Bug fixes
- Feature enhancements

## 📄 License

MIT License - Feel free to use this project for personal or educational purposes.

## 🐛 Known Issues

- Text-to-speech may not work in older browsers
- Some browsers may require user interaction before playing audio
- File upload only accepts text-based CSV files

## 💡 Future Enhancements

- [ ] Spaced repetition algorithm
- [ ] User accounts and progress saving
- [ ] Multiple language support
- [ ] Flashcard mode
- [ ] Export/import progress
- [ ] Dark/light theme toggle
- [ ] Mobile app version
- [ ] Gamification (points, streaks, achievements)

## 📞 Support

If you encounter any issues or have suggestions, please open an issue in the repository.

---

**Happy Learning! 📚✨**

Made with ❤️ for vocabulary enthusiasts
