import os
import glob

# Paths
admin_pages_dir = '/home/gowtham/gowtham/Dev/Project/Frontend/src/pages/admin'
admin_layout_path = '/home/gowtham/gowtham/Dev/Project/Frontend/src/components/layouts/AdminLayout.jsx'

files_to_process = glob.glob(os.path.join(admin_pages_dir, '*.jsx'))
files_to_process.append(admin_layout_path)

replacements = {
    'bg-dark-950': 'bg-background',
    'bg-dark-900': 'bg-surface',
    'bg-dark-800': 'bg-white',
    'bg-dark-700': 'bg-surface-container',
    'text-dark-100': 'text-on-surface',
    'text-white': 'text-on-surface',
    'text-dark-200': 'text-on-surface-variant',
    'text-dark-300': 'text-on-surface-variant',
    'text-dark-400': 'text-on-surface-variant',
    'text-dark-500': 'text-on-surface-variant',
    'border-dark-700/50': 'border-2 border-black',
    'border-dark-700': 'border-2 border-black',
    'shadow-glass': 'shadow-brutal',
    'shadow-glow': 'shadow-brutal',
}

for file_path in files_to_process:
    with open(file_path, 'r') as f:
        content = f.read()

    # Do replacements in a specific order to avoid partial matches
    # e.g., border-dark-700/50 should be replaced before border-dark-700
    for old, new in sorted(replacements.items(), key=lambda x: len(x[0]), reverse=True):
        content = content.replace(old, new)

    with open(file_path, 'w') as f:
        f.write(content)

print(f"Processed {len(files_to_process)} files.")
