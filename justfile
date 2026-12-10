zen:
    #!/usr/bin/env bash
    set -euo pipefail
    ini="$HOME/.zen/profiles.ini"
    profile=$(awk -F= '/^\[Install/ {i=1} i && /^Default=/ {print $2; exit}' "$ini")
    [ -n "$profile" ] || profile=$(awk -F= '/^Path=/ {p=$2} /^Default=1/ {print p; exit}' "$ini")
    dir="$HOME/.zen/$profile"
    for f in user.js zen-themes.json chrome; do
        target="$dir/$f"
        if [ -e "$target" ] && [ ! -L "$target" ]; then mv "$target" "$target.bak"; fi
        ln -sfn "{{justfile_directory()}}/zen/$f" "$target"
        echo "linked $target"
    done
