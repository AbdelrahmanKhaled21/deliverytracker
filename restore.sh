# 1. Set your project path
TARGET_DIR="/Users/lydian/Work/P2"

# 2. Path to the IDE's secret history map
HISTORY_DIR="$HOME/Library/Application Support/Antigravity/User/History"

# 3. This script finds the mapping and restores the files
find "$HISTORY_DIR" -name "entries.json" | while read map_file; do
    folder=$(dirname "$map_file")
    # Get the original file path from the JSON and the latest version's filename
    original_path=$(grep -o '"resource":[^,]*' "$map_file" | sed 's/"resource":"file:\/\///' | sed 's/"//')
    latest_version=$(ls -t "$folder" | grep -v "entries.json" | head -n 1)
    
    if [ ! -z "$original_path" ] && [ ! -z "$latest_version" ]; then
        echo "Restoring: $original_path"
        mkdir -p "$(dirname "$original_path")"
        cp "$folder/$latest_version" "$original_path"
    fi
done