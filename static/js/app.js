// ===== DOM Elements =====
const textInput = document.getElementById('textInput');
const charCount = document.getElementById('charCount');
const wordCount = document.getElementById('wordCount');
const estimatedDuration = document.getElementById('estimatedDuration');
// Language is hardcoded to English ('en')
const speedBtns = document.querySelectorAll('.speed-btn');
const generateBtn = document.getElementById('generateBtn');
const playerSection = document.getElementById('playerSection');
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const downloadBtn = document.getElementById('downloadBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const progressThumb = document.getElementById('progressThumb');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const themeToggle = document.getElementById('themeToggle');
const toast = document.getElementById('toast');

// ===== State =====
let currentSpeed = 'normal';
let currentAudioUrl = '';
let currentFilename = '';
let history = JSON.parse(localStorage.getItem('tts_history') || '[]');

// Language hardcoded to English
const DEFAULT_LANGUAGE = 'en';

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    renderHistory();
    setupEventListeners();
});

// ===== Event Listeners =====
function setupEventListeners() {
    // Text input
    textInput.addEventListener('input', updateTextStats);

    // Speed buttons
    speedBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            speedBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSpeed = btn.dataset.speed;
        });
    });

    // Generate button
    generateBtn.addEventListener('click', generateSpeech);

    // Player controls
    playBtn.addEventListener('click', togglePlay);
    stopBtn.addEventListener('click', stopAudio);
    downloadBtn.addEventListener('click', downloadAudio);

    // Progress bar
    progressBar.addEventListener('click', seekAudio);

    // Audio events
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('loadedmetadata', updateDuration);
    audioPlayer.addEventListener('ended', onAudioEnded);

    // History
    clearHistoryBtn.addEventListener('click', clearHistory);

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);
}

// ===== Text Stats =====
function updateTextStats() {
    const text = textInput.value;
    const chars = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const duration = Math.ceil(words / 2.5); // ~150 words per minute = 2.5 per second

    charCount.textContent = chars;
    wordCount.textContent = words;
    estimatedDuration.textContent = duration;

    // Update counter color when near limit
    if (chars > 4500) {
        charCount.style.color = 'var(--error)';
    } else if (chars > 4000) {
        charCount.style.color = 'var(--warning)';
    } else {
        charCount.style.color = '';
    }
}

// ===== Speech Generation =====
async function generateSpeech() {
    const text = textInput.value.trim();

    if (!text) {
        showToast('Please enter some text', 'error');
        textInput.focus();
        return;
    }

    generateBtn.classList.add('loading');

    try {
        const response = await fetch('/api/speak', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                text: text,
                language: DEFAULT_LANGUAGE,
                slow: currentSpeed === 'slow'
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate speech');
        }

        // Update audio player
        currentAudioUrl = data.audio_url;
        currentFilename = data.filename;
        audioPlayer.src = currentAudioUrl;

        // Show player section
        playerSection.classList.add('active');

        // Auto-play
        audioPlayer.play();
        playBtn.classList.add('playing');

        // Add to history
        addToHistory({
            text: text.substring(0, 100),
            language: 'English',
            languageCode: DEFAULT_LANGUAGE,
            speed: currentSpeed,
            audioUrl: currentAudioUrl,
            filename: currentFilename,
            timestamp: Date.now()
        });

        showToast('Speech generated successfully!', 'success');

    } catch (error) {
        console.error('Generation error:', error);
        showToast(error.message, 'error');
    } finally {
        generateBtn.classList.remove('loading');
    }
}

// ===== Audio Player Controls =====
function togglePlay() {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playBtn.classList.add('playing');
    } else {
        audioPlayer.pause();
        playBtn.classList.remove('playing');
    }
}

function stopAudio() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    playBtn.classList.remove('playing');
    updateProgress();
}

function seekAudio(e) {
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audioPlayer.currentTime = percent * audioPlayer.duration;
}

function updateProgress() {
    if (audioPlayer.duration) {
        const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFill.style.width = `${percent}%`;
        progressThumb.style.left = `${percent}%`;
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    }
}

function updateDuration() {
    durationEl.textContent = formatTime(audioPlayer.duration);
}

function onAudioEnded() {
    playBtn.classList.remove('playing');
    progressFill.style.width = '0%';
    progressThumb.style.left = '0%';
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function downloadAudio() {
    if (currentFilename) {
        const link = document.createElement('a');
        link.href = `/api/download/${currentFilename}`;
        link.download = 'speech.mp3';
        link.click();
        showToast('Download started!', 'success');
    }
}

// ===== History Management =====
function addToHistory(item) {
    // Remove duplicates with same text
    history = history.filter(h => h.text !== item.text);

    // Add to beginning
    history.unshift(item);

    // Keep only last 10 items
    history = history.slice(0, 10);

    // Save to localStorage
    localStorage.setItem('tts_history', JSON.stringify(history));

    // Re-render
    renderHistory();
}

function renderHistory() {
    if (history.length === 0) {
        historyList.innerHTML = `
            <div class="empty-history">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                    <path d="M12 8v4l3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <p>No history yet. Generate your first speech!</p>
            </div>
        `;
        return;
    }

    historyList.innerHTML = history.map((item, index) => `
        <div class="history-item" data-index="${index}">
            <button class="history-play-btn" onclick="playHistoryItem(${index})" title="Play">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="5,3 19,12 5,21" fill="currentColor"/>
                </svg>
            </button>
            <div class="history-content">
                <div class="history-text">${escapeHtml(item.text)}${item.text.length >= 100 ? '...' : ''}</div>
                <div class="history-meta">${item.language} • ${item.speed} • ${formatTimestamp(item.timestamp)}</div>
            </div>
            <button class="history-delete-btn" onclick="deleteHistoryItem(${index})" title="Delete">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </button>
        </div>
    `).join('');
}

function playHistoryItem(index) {
    const item = history[index];
    if (item && item.audioUrl) {
        // Check if audio is still available
        currentAudioUrl = item.audioUrl;
        currentFilename = item.filename;
        audioPlayer.src = currentAudioUrl;
        playerSection.classList.add('active');
        audioPlayer.play().then(() => {
            playBtn.classList.add('playing');
        }).catch(() => {
            // Audio expired, regenerate
            textInput.value = item.text;
            currentSpeed = item.speed;
            speedBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.speed === currentSpeed);
            });
            updateTextStats();
            generateSpeech();
        });
    }
}

function deleteHistoryItem(index) {
    history.splice(index, 1);
    localStorage.setItem('tts_history', JSON.stringify(history));
    renderHistory();
    showToast('Item deleted', 'success');
}

function clearHistory() {
    if (history.length === 0) return;

    history = [];
    localStorage.setItem('tts_history', JSON.stringify(history));
    renderHistory();
    showToast('History cleared', 'success');
}

function formatTimestamp(ts) {
    const now = Date.now();
    const diff = now - ts;

    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return new Date(ts).toLocaleDateString();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== Theme Management =====
function loadTheme() {
    const theme = localStorage.getItem('tts_theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('tts_theme', newTheme);
}

// ===== Keyboard Shortcuts =====
function handleKeyboard(e) {
    // Ctrl+Enter to generate
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        generateSpeech();
    }

    // Space to toggle play (when not typing)
    if (e.key === ' ' && document.activeElement !== textInput) {
        e.preventDefault();
        if (currentAudioUrl) togglePlay();
    }
}

// ===== Toast Notifications =====
function showToast(message, type = 'success') {
    toast.className = `toast ${type}`;
    toast.querySelector('.toast-message').textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Make functions available globally for onclick handlers
window.playHistoryItem = playHistoryItem;
window.deleteHistoryItem = deleteHistoryItem;
