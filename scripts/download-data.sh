#!/bin/bash
set -e

DATA_DIR="src/data"
REPO_URL="https://github.com/coreyhaines31/marketingskills/archive/refs/heads/main.zip"

echo "Downloading marketing skills data..."
mkdir -p "$DATA_DIR"

if [ ! -d "$DATA_DIR/skills" ] || [ ! -d "$DATA_DIR/tools" ]; then
  curl -sL "$REPO_URL" -o /tmp/marketingskills.zip
  unzip -qo /tmp/marketingskills.zip -d /tmp/marketingskills-dl
  cp -r /tmp/marketingskills-dl/marketingskills-main/skills "$DATA_DIR/skills"
  cp -r /tmp/marketingskills-dl/marketingskills-main/tools "$DATA_DIR/tools"
  rm -rf /tmp/marketingskills.zip /tmp/marketingskills-dl
  echo "Data downloaded successfully: $(ls $DATA_DIR/skills | wc -l) skills, $(ls $DATA_DIR/tools/clis/*.js 2>/dev/null | wc -l) tools"
else
  echo "Data already exists, skipping download"
fi
