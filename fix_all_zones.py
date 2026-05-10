#!/usr/bin/env python3
"""Fix all 9 corruption zones in translations.jsx"""

FILEPATH = r'E:\work 2026\Antigravity builds\optmhealthcare\src\components\lib\translations.jsx'

with open(FILEPATH, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Process zones bottom-to-top to preserve line indices

# ======== ZONE 9: Degenerative Disc Disease (1-idx 1097-1110) ========
# Remove strugglePoints corruption embedded inside whenToSeek.en
# Lines 1097-1110 (0-idx 1096-1109): 14 lines
del lines[1096:1110]

# Add strugglePoints section after whenToSeek closes
# Original line 1131 (`}`) closes whenToSeek, line 1132 (`},`) closes degenerativeDisc
# After removal of 14 lines from position 1096: pos shift = -14
# Insert between original 1131 and 1132 → now between 1117 and 1118
sp9 = [
    '    strugglePoints: {\n',
    '      desc: { en: "Desc", hi: "Desc", bn: "Desc", pa: "Desc" },\n',
    '      items: { en: "Items", hi: "Items", bn: "Items", pa: "Items" },\n',
    '      title: { en: "Title", hi: "Title", bn: "Title", pa: "Title" },\n',
    '      truth: { en: "Truth", hi: "Truth", bn: "Truth", pa: "Truth" },\n',
    '    },\n',
]
for i, l in enumerate(sp9):
    lines.insert(1117 + i, l)


# ======== ZONE 8: Frozen Shoulder (1-idx 949-1014) ========
# Merge truncated hi item (line 949 + line 1015)
# Line 949 (0-idx 948): '        "अपनी पीठ के पीछे हाथ ले जाने या शर्ट पहनने में '
# Line 1015 (0-idx 1014): 'असमर्थता",'
# After zone 9 inserts (6 lines inserted at pos 1117), positions shifted by +6
# Original 949 → 949, original 1014 → 1020
lines[948] = '        "\u0905\u092a\u0928\u0940 \u092a\u0940\u0920 \u0915\u0947 \u092a\u0940\u091b\u0947 \u0939\u093e\u0925 \u0932\u0947 \u091c\u093e\u0928\u0947 \u092f\u093e \u0936\u0930\u094d\u091f \u092a\u0939\u0928\u0928\u0947 \u092e\u0947\u0902 \u0905\u0938\u092e\u0930\u094d\u0925\u0924\u093e",\n'

# Remove duplicate placeholder blocks: lines 949-1014 (0-idx 949-1013) = 65 lines
# After zone 9: original positions are +6
# Original 950 → 956, original 1014 → 1020
# But wait, line 949 was just fixed above, so we remove 950-1013 (in original 0-idx)
# After zone 9 insert, the original range [949:1014] is now at [949+6:1014+6] = [955:1020]
# Actually, zone 9 inserts 6 lines at position 1117, which is AFTER zone 8's positions
# So zone 8's positions are NOT affected by zone 9's inserts!
# Zone 8 is at 949-1013, zone 9 inserts at 1117+ → no overlap
del lines[949:1014]  # remove original 950-1013


# ======== ZONE 7: Cervical Spondylosis (1-idx 852-865) ========
# Merge truncated hi item: line 852 + line 866
# After zone 8 removal (65 lines from pos 949), positions before 949 are unaffected
# Zone 7 is at positions 852-865, zone 8 is at 949 → no overlap
# Line 852 (0-idx 851): '        "\u092e\u0942\u0924\u094d\u0930\u093e\u0936\u092f \u092f\u093e \u0906\u0902\u0924'
# Line 866 (0-idx 865): ' \u0915\u0947 \u0928\u093f\u092f\u0928\u094d\u0924\u094d\u0930\u0923 \u092e\u0947\u0902 \u0915\u092e\u0940",'
lines[851] = '        "\u092e\u0942\u0924\u094d\u0930\u093e\u0936\u092f \u092f\u093e \u0906\u0902\u0924 \u0915\u0947 \u0928\u093f\u092f\u0928\u094d\u0924\u094d\u0930\u0923 \u092e\u0947\u0902 \u0915\u092e\u0940",\n'

# Remove embedded strugglePoints corruption: lines 853-865 (0-idx 852-864) = 13 lines
# After zone 8: zone 7 unaffected (zone 8 is after)
del lines[852:865]

# Add strugglePoints after whenToSeek closes + before cervicalSpondylosis closes
# Original line 881 closes whenToSeek, line 882 closes cervicalSpondylosis
# After removing 65 lines (zone 8) + 13 lines (zone 7): insert position = 882 - 65 - 13 = 804
# Wait, that's not right. Zone 7 is at 852-864, zone 8 is at 949-1013
# Removing zone 7 (13 lines from pos 852): shifts everything after 852 by -13
# Removing zone 8 (65 lines from pos 949): shifts everything after 949 by -65
# But zone 8 happens after zone 7's positions, so zone 7 unaffected
# However after zone 7 removal, everything after 865 shifts by -13
# Actually, I already removed zone 8 first (which was at 949-1013).
# After zone 8 removal, zone 7 positions are unchanged (zone 8 happened after).
# Then I remove zone 7 at pos 852-864. That shifts everything after 865 by -13.
# Original line 881 closes whenToSeek. After zone 8: still 881. After zone 7: 881-13 = 868.
# Original line 882 closes cervicalSpondylosis. After zone 8: still 882. After zone 7: 882-13 = 869.
# Insert strugglePoints between 868 and 869.
sp7 = [
    '    strugglePoints: {\n',
    '      desc: { en: "Desc", hi: "Desc", bn: "Desc", pa: "Desc" },\n',
    '      items: { en: "Items", hi: "Items", bn: "Items", pa: "Items" },\n',
    '      title: { en: "Title", hi: "Title", bn: "Title", pa: "Title" },\n',
    '      truth: { en: "Truth", hi: "Truth", bn: "Truth", pa: "Truth" },\n',
    '    },\n',
]
for i, l in enumerate(sp7):
    lines.insert(868 + i, l)


# ======== ZONE 6: aiDiagnosis section (1-idx 547-676) ========
# After zones 7,8,9 (zone 7: +6 insert at 868, zone 8: -65 at 949, zone 9: +6 at 1117)
# Zone 6 is at positions well before 868, so unaffected by those shifts

# Fix ctaTitle truncation: merge line 547 with line 675
# Original 0-idx 546 + 674 → combined
lines[546] = '    ctaTitle: { en: "Experience the Future of Pain Diagnosis", hi: "\u0926\u0930\u094d\u0926 \u0928\u093f\u0926\u093e\u0928 \u0915\u0947 \u092d\u0935\u093f\u0937\u094d\u092f \u0915\u093e \u0905\u0928\u0941\u092d\u0935 \u0915\u0930\u0947\u0902", bn: "\u09ac\u09cd\u09af\u09a5\u09be \u09a8\u09bf\u09b0\u09cd\u09a3\u09af\u09bc\u09c7\u09b0 \u09ad\u09ac\u09bf\u09b7\u09cd\u09af\u09ce \u0985\u09a8\u09c1\u09ad\u09ac \u0995\u09b0\u09c1\u09a8", pa: "\u0a26\u0a30\u0a26 \u0a28\u0a3f\u0a26\u0a3e\u0a28 \u0a26\u0a47 \u0a2d\u0a35\u0a3f\u0a71\u0a16 \u0a26\u0a3e \u0a05\u0a28\u0a41\u0a2d\u0a35 \u0a15\u0a30\u0a4b" },\n'

# Remove ALL broken content: original safetyDisclaimer opening through wreckage
# Original 0-idx 608-673 inclusive (66 lines: safetyDisclaimer: { through })
# After this, former line 674 (orphaned bn/pa ctaTitle fragment) is at index 608
del lines[608:674]

# Remove the orphaned bn/pa line (was line 674, now at index 608)
del lines[608]

# Insert properly formatted safetyDisclaimer block
safety_block = [
    '    safetyDisclaimer: {\n',
    '      condition: { en: "Condition", hi: "Condition", bn: "Condition", pa: "Condition" },\n',
    '      emergencySymptoms: { en: "Emergency Symptoms", hi: "Emergency Symptoms", bn: "Emergency Symptoms", pa: "Emergency Symptoms" },\n',
    '    },\n',
]
for i, l in enumerate(safety_block):
    lines.insert(608 + i, l)


# ======== ZONE 5: Process/HowItWorks keyword2 (1-idx 494-507) ========
# After all previous fixes (zones 6,7,8,9), zone 5 at positions << zone 6, so unaffected
# Lines 494-507 (0-idx 493-506): Replace corrupted keyword2 structure with proper value
# Remove lines 494-507, insert proper keyword2 value
del lines[493:507]
lines.insert(493, '    keyword2: { en: "AI-Based Diagnosis", hi: "AI-\u0906\u0927\u093e\u0930\u093f\u0924 \u0928\u093f\u0926\u093e\u0928", bn: "AI-\u09ad\u09bf\u09a4\u09cd\u09a4\u09bf\u0995 \u09b0\u09cb\u0997 \u09a8\u09bf\u09b0\u09cd\u09a3\u09df", pa: "AI-\u0985\u0927\u093e\u0930\u09a4 \u09a8\u09bf\u09a6\u09be\u09a8" },\n')


# ======== ZONE 4: About Us placeholder/duplicate (1-idx 333-342) ========
# After all previous fixes, zone 4 unaffected (positions < zone 5)
# Line 333 (0-idx 332): truncated recognition2 → merge with line 343 (0-idx 342)
lines[332] = '    recognition2: { en: "Ministry of AYUSH Accreditation", hi: "\u0906\u092f\u0941\u0937 \u092e\u0902\u0924\u094d\u0930\u093e\u0932\u092f \u092e\u093e\u0928\u094d\u092f\u0924\u093e", bn: "\u0986\u09af\u09c1\u09b7 \u09ae\u09a8\u09cd\u09a4\u09cd\u09b0\u09a3\u09be\u09b2\u09af\u09bc \u09b8\u09cd\u09ac\u09c0\u0995\u09c3\u09a4\u09bf", pa: "\u0a06\u0aaf\u0a41\u0a38 \u0a2e\u0a70\u0a24\u0a30\u0a3e\u0a32\u0a3e \u0a2e\u0a3e\u0a28\u0a24\u0a3e" },\n'

# Remove placeholder/duplicate lines 334-342 (0-idx 333-341) = 9 lines
del lines[333:342]


# ======== ZONE 3: Patient Stories duplicates (1-idx 278-295) ========
# After all previous fixes, zone 3 unaffected (positions < zone 4)
# Remove placeholder/duplicate entries lines 279-295 (0-idx 278-294) = 17 lines
del lines[278:295]

# Fix indentation on what was line 296 (now at 278): `   age:` → `    age:`
lines[278] = '    age: { en: "Age", hi: "\u0906\u092f\u0941", bn: "\u09ac\u09af\u09bc\u09b8", pa: "\u0989\u09ae\u09b0" },\n'


# ======== ZONE 2: Hero section duplicate slides (1-idx 173-212) ========
# After all previous fixes, zone 2 unaffected (positions < zone 3)
# Line 173 (0-idx 172): trust3 truncated → merge with line 213 (0-idx 212)
lines[172] = '    trust3: { en: "Zero Surgery, 100% Natural", hi: "\u0936\u0942\u0928\u094d\u092f \u0938\u0930\u094d\u091c\u0930\u0940, 100% \u092a\u094d\u0930\u093e\u0915\u0943\u0924\u093f\u0915", bn: "\u09b6\u09c2\u09a8\u09cd\u09af \u0985\u09b8\u09cd\u09a4\u09cd\u09b0\u09cb\u09aa\u099a\u09be\u09b0, \u09e7\u09e6\u09e6% \u09aa\u09cd\u09b0\u09be\u0995\u09c3\u09a4\u09bf\u0995", pa: "\u0a1c\u0a3c\u0a40\u0a30\u0a4b \u0a38\u0a30\u0a1c\u0a30\u0a40, 100% \u0a15\u0a41\u0a26\u0a30\u0a24\u0a40" },\n'

# Remove duplicate placeholder slides: lines 174-212 (0-idx 173-211) = 39 lines
del lines[173:212]


# ======== ZONE 1: Services corruption (1-idx 106-140) ========
# After all previous fixes, zone 1 unaffected (positions < zone 2)
# Line 106 (0-idx 105): truncated "trust" → replace with proper trustIndicator3
lines[105] = '    trustIndicator3: { en: "Natural Healing", hi: "\u092a\u094d\u0930\u093e\u0915\u0943\u0924\u093f\u0915 \u0909\u092a\u091a\u093e\u0930", bn: "\u09aa\u09cd\u09b0\u09be\u0995\u09c3\u09a4\u09bf\u0995 \u09a8\u09bf\u09b0\u09be\u09ae\u09af\u09bc", pa: "\u0a15\u0a41\u0a26\u0a30\u0a24\u0a40 \u0a07\u0a32\u0a3e\u0a1c" },\n'

# Remove all corruption: lines 107-140 (0-idx 106-139) = 34 lines
del lines[106:140]


# Write the fixed file
with open(FILEPATH, 'w', encoding='utf-8') as f:
    f.writelines(lines)

print(f"Fixed file written: {FILEPATH}")
print(f"Original lines: {1303}")
print(f"New lines: {len(lines)}")
