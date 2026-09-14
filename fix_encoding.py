import os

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
    "src/pages/treatments.jsx",
    "src/pages/chronic-pain-treatment.jsx",
    "src/pages/knee-pain-treatment-delhi.jsx"
]

for file_path in files:
    if os.path.exists(file_path):
        # Read as raw bytes
        with open(file_path, 'rb') as f:
            raw_data = f.read()

        # Attempt to decode as cp1252 and re-encode as utf-8
        try:
            decoded = raw_data.decode('cp1252')
            fixed_content = decoded.encode('utf-8')
            
            with open(file_path, 'wb') as f:
                f.write(fixed_content)
            print(f"Fixed encoding: {file_path}")
        except Exception as e:
            print(f"Failed to fix {file_path}: {e}")
    else:
        print(f"File not found: {file_path}")
