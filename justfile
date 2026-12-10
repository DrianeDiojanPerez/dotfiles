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
    # Zen rewrites these by replacing the file, which would break a symlink.
    for f in containers.json customKeys.json handlers.json; do
        target="$dir/$f"
        if [ -e "$target" ]; then cp "$target" "$target.bak"; fi
        cp "{{justfile_directory()}}/zen/$f" "$target"
        echo "copied $target"
    done
    sudo install -Dm644 "{{justfile_directory()}}/zen/policies.json" /etc/zen/policies/policies.json
    echo "installed /etc/zen/policies/policies.json"

zen-save:
    #!/usr/bin/env bash
    set -euo pipefail
    ini="$HOME/.zen/profiles.ini"
    profile=$(awk -F= '/^\[Install/ {i=1} i && /^Default=/ {print $2; exit}' "$ini")
    [ -n "$profile" ] || profile=$(awk -F= '/^Path=/ {p=$2} /^Default=1/ {print p; exit}' "$ini")
    dir="$HOME/.zen/$profile"
    for f in containers.json customKeys.json handlers.json; do
        python3 -I -m json.tool --indent 2 "$dir/$f" > "{{justfile_directory()}}/zen/$f"
        echo "saved $f"
    done
