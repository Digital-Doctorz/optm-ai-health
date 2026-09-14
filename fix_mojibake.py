import os

replacements = {
    "ðŸ’Š": "💊",
    "ðŸš¶": "🚶",
    "ðŸ“‰": "📉",
    "ðŸ”’": "🔒",
    "ðŸ›Œ": "🛎️",
    "ðŸ’¡": "💡",
    "ðŸŽ¯": "🎯",
    "ðŸ”¥": "🔥",
    "ðŸ”‹": "🔋",
    "ðŸ’ª": "💪",
    "ðŸ¦´": "🦴",
    "ðŸ§¹": "🧹",
    "ðŸ©¸": "🧪",
    "ðŸŒ ": "🌿",
    "ðŸ§©": "🧩",
    "ðŸ’º": "💺",
    "ðŸ”„": "🔄",
    "ðŸš¨": "🚨",
    "ðŸ¤š": "🤲",
    "ðŸ’‡": "💇",
    "ðŸŒ™": "🌙",
    "ðŸ”—": "🔗",
    "ðŸ”´": "🔴",
    "ðŸŒ…": "🌤️",
    "ðŸ †": "🏆",
    "ðŸ”¬": "🔬",
    "ðŸ¦µ": "🦴",
    "ðŸ›¡ï¸ ": "🛡️"
}

files = [
    "src/pages/AdvancedPhytotherapy.jsx",
    "src/pages/avoid-knee-surgery-protocol.jsx",
    "src/pages/best-slipped-disc-treatment-panchkula.jsx",
    "src/pages/BioMuscleIndex.jsx",
    "src/pages/blog.jsx",
    "src/pages/chronic-back-pain-treatment-delhi.jsx",
    "src/pages/chronic-back-pain-treatment-panchkula.jsx",
    "src/pages/frozen-shoulder-therapy-panchkula.jsx",
    "src/pages/knee-joint-degeneration-therapy-panchkula.jsx",
    "src/pages/knee-pain.jsx",
    "src/pages/natural-pain-relief.jsx",
    "src/pages/pain-management-delhi.jsx",
    "src/pages/pain-management-panchkula.jsx",
    "src/pages/Panchkula.jsx",
    "src/pages/sciatica-treatment-delhi.jsx",
    "src/pages/sciatica-treatment-kolkata.jsx",
    "src/pages/sciatica-treatment-panchkula.jsx",
    "src/pages/treatments.jsx"
]

for file_path in files:
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        for k, v in replacements.items():
            content = content.replace(k, v)
            
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Processed {file_path}")
    else:
        print(f"File not found: {file_path}")
