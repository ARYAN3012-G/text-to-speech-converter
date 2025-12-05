# 🎤 VoiceWave - Text to Speech Converter

Convert any text into natural-sounding speech and download it as an MP3 file. Built with Flask and powered by Google's Text-to-Speech API.

[![Python](https://img.shields.io/badge/Python-3.7+-blue.svg)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.0-green.svg)](https://flask.palletsprojects.com/)
[![gTTS](https://img.shields.io/badge/gTTS-2.5-orange.svg)](https://github.com/pndurette/gTTS)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Live-Demo-success.svg)](https://text-to-speech-converter-t79c.onrender.com)

![VoiceWave Banner](https://via.placeholder.com/800x200/6366f1/ffffff?text=VoiceWave+Text+to+Speech)

## 🌐 Live Demo

**Try it now**: [https://text-to-speech-converter-t79c.onrender.com](https://text-to-speech-converter-t79c.onrender.com)

> ⚠️ **Note**: Free tier may take 30 seconds to wake up if inactive.

---

## ✨ Features

- 🎵 **Text to Speech Conversion** - Convert any text into natural audio
- 📥 **MP3 Download** - Download generated speech as MP3 files
- ⚡ **Two Speed Options** - Normal and Slow speech speeds
- 🎨 **Modern UI** - Beautiful, responsive design with dark/light themes
- 🎧 **Built-in Audio Player** - Play audio before downloading
- 📝 **History Tracking** - Keep track of your recent conversions
- ⌨️ **Keyboard Shortcuts** - `Ctrl+Enter` to generate, `Space` to play/pause
- 📱 **Mobile Responsive** - Works perfectly on all devices

---

## 🚀 Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ARYAN3012-G/text-to-speech-converter.git
   cd text-to-speech-converter
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open in browser**
   ```
   http://localhost:5000
   ```

That's it! 🎉

---

## 🎯 Use Cases

| Use Case | Description |
|----------|-------------|
| 🎬 **Content Creation** | Generate voice-overs for videos and presentations |
| 📚 **Accessibility** | Convert text to audio for visually impaired users |
| 🎓 **Language Learning** | Listen to pronunciation of words and sentences |
| 📖 **Audiobooks** | Create audio versions of written content |
| 🎙️ **Podcasts** | Generate intro/outro voice tracks |
| 📢 **Announcements** | Create audio announcements quickly |

---

## 🛠️ Tech Stack

- **Backend**: Flask (Python)
- **TTS Engine**: gTTS (Google Text-to-Speech)
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Styling**: Custom CSS with glassmorphism effects
- **Icons**: Inline SVG graphics
- **Fonts**: Google Fonts (Inter)

---

## 📂 Project Structure

```
text-to-speech-converter/
├── app.py                 # Flask application
├── requirements.txt       # Python dependencies
├── Procfile              # Deployment configuration
├── README.md             # Project documentation
├── static/
│   ├── css/
│   │   └── style.css     # Application styling
│   └── js/
│       └── app.js        # Frontend logic
└── templates/
    └── index.html        # Main HTML page
```

---

## 🎨 Screenshots

### Light Theme
![Light Theme](https://via.placeholder.com/600x400/f0f4ff/1a1f36?text=Light+Theme)

### Dark Theme
![Dark Theme](https://via.placeholder.com/600x400/0f0f1a/f8fafc?text=Dark+Theme)

---

## 🌐 Deployment

### Deploy on Render (Recommended)

1. Push your code to GitHub
2. Sign up at [render.com](https://render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Render will auto-detect settings from `Procfile`
6. Click "Create Web Service"

Your app will be live at: `https://your-app-name.onrender.com`

### Other Platforms

- **Railway**: Auto-detects Flask apps
- **PythonAnywhere**: Manual upload and configuration
- **Heroku**: Use the provided `Procfile`

---

## ⚙️ Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 5000 | Port number for the server |

### Customization

- **Character Limit**: Modify `maxlength` in `index.html` (default: 5000)
- **History Limit**: Change limit in `app.js` (default: 10 items)
- **Cleanup Time**: Adjust in `app.py` (default: 1 hour)

---

## 📝 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Main application page |
| `/api/speak` | POST | Generate speech from text |
| `/api/audio/<filename>` | GET | Stream audio file |
| `/api/download/<filename>` | GET | Download audio file |

### Example API Request

```bash
curl -X POST http://localhost:5000/api/speak \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello, world!",
    "language": "en",
    "slow": false
  }'
```

---

## 🎮 Keyboard Shortcuts

- `Ctrl + Enter` - Generate speech
- `Space` - Play/Pause audio (when not typing)

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Aryan Rajesh Gadam**

- GitHub: [@ARYAN3012-G](https://github.com/ARYAN3012-G)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/YOUR_PROFILE)

---

## 🙏 Acknowledgments

- [gTTS](https://github.com/pndurette/gTTS) - Google Text-to-Speech library
- [Flask](https://flask.palletsprojects.com/) - Web framework
- [Google Fonts](https://fonts.google.com/) - Inter font family

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/ARYAN3012-G/text-to-speech-converter?style=social)
![GitHub forks](https://img.shields.io/github/forks/ARYAN3012-G/text-to-speech-converter?style=social)
![GitHub issues](https://img.shields.io/github/issues/ARYAN3012-G/text-to-speech-converter)

---

## 🔮 Future Enhancements

- [ ] Multiple voice options
- [ ] Additional language support
- [ ] Batch text processing
- [ ] File upload (.txt, .docx)
- [ ] Custom voice settings (pitch, volume)
- [ ] User accounts and saved history
- [ ] API authentication
- [ ] Premium features

---

<div align="center">
  
Made with ❤️ by Aryan Rajesh Gadam

⭐ Star this repo if you find it helpful!

</div>
