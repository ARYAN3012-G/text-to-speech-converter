from flask import Flask, request, jsonify, send_file, render_template
from flask_cors import CORS
from gtts import gTTS, lang
import os
import uuid
import tempfile
import threading
import time

app = Flask(__name__)
CORS(app)

# Create a temporary directory for audio files
AUDIO_DIR = os.path.join(tempfile.gettempdir(), 'gtts_audio')
os.makedirs(AUDIO_DIR, exist_ok=True)

# Cleanup old files periodically
def cleanup_old_files():
    """Remove audio files older than 1 hour"""
    while True:
        time.sleep(3600)  # Run every hour
        try:
            current_time = time.time()
            for filename in os.listdir(AUDIO_DIR):
                filepath = os.path.join(AUDIO_DIR, filename)
                if os.path.isfile(filepath):
                    file_age = current_time - os.path.getmtime(filepath)
                    if file_age > 3600:  # 1 hour
                        os.remove(filepath)
        except Exception as e:
            print(f"Cleanup error: {e}")

# Start cleanup thread
cleanup_thread = threading.Thread(target=cleanup_old_files, daemon=True)
cleanup_thread.start()

@app.route('/')
def index():
    """Serve the main page"""
    return render_template('index.html')

@app.route('/api/languages', methods=['GET'])
def get_languages():
    """Get all supported languages"""
    languages = lang.tts_langs()
    # Sort by language name
    sorted_langs = dict(sorted(languages.items(), key=lambda x: x[1]))
    return jsonify(sorted_langs)

@app.route('/api/speak', methods=['POST'])
def speak():
    """Convert text to speech"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        text = data.get('text', '').strip()
        language = data.get('language', 'en')
        slow = data.get('slow', False)
        
        if not text:
            return jsonify({'error': 'Text is required'}), 400
        
        if len(text) > 5000:
            return jsonify({'error': 'Text too long. Maximum 5000 characters allowed.'}), 400
        
        # Generate unique filename
        filename = f"{uuid.uuid4()}.mp3"
        filepath = os.path.join(AUDIO_DIR, filename)
        
        # Create speech
        tts = gTTS(text=text, lang=language, slow=slow)
        tts.save(filepath)
        
        return jsonify({
            'success': True,
            'audio_url': f'/api/audio/{filename}',
            'filename': filename
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/audio/<filename>', methods=['GET'])
def get_audio(filename):
    """Serve audio file"""
    filepath = os.path.join(AUDIO_DIR, filename)
    
    if not os.path.exists(filepath):
        return jsonify({'error': 'Audio file not found'}), 404
    
    return send_file(filepath, mimetype='audio/mpeg')

@app.route('/api/download/<filename>', methods=['GET'])
def download_audio(filename):
    """Download audio file"""
    filepath = os.path.join(AUDIO_DIR, filename)
    
    if not os.path.exists(filepath):
        return jsonify({'error': 'Audio file not found'}), 404
    
    return send_file(filepath, mimetype='audio/mpeg', as_attachment=True, 
                     download_name='speech.mp3')

if __name__ == '__main__':
    print("🎤 gTTS Text-to-Speech Server Starting...")
    print("📍 Open http://localhost:5000 in your browser")
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
