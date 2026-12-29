#!/bin/bash
# Saves today's reading as daily-reading/today.mp3, so the player on
# greenhills.church/daily-bible-reading/ can always use the same address.
# Run after build-feed.js: it takes the newest item in feed.xml.
#   get-audio.sh [strict]   strict: stop if Internet Archive can't deliver today's file
cd "$(dirname "$0")"
item=$(grep -m1 "<enclosure" feed.xml)
url=$(sed -E 's/.*url="([^"]+)".*/\1/' <<< "$item")
bytes=$(sed -E 's/.*length="([0-9]+)".*/\1/' <<< "$item")
if curl -fsSL --retry 4 --retry-delay 15 --retry-all-errors --max-time 180 -o today.mp3 "$url" &&
   [ "$(wc -c < today.mp3)" -eq "$bytes" ]; then
  echo "today.mp3 is $url"
  exit 0
fi
rm -f today.mp3
if [ "$1" = "strict" ]; then
  echo "Today's audio could not be downloaded; a later run will try again."
  exit 1
fi
# A website change should still publish while Internet Archive is down,
# so keep the audio that is already on the site.
echo "Using the audio already on the site."
curl -fsSL --retry 3 --max-time 180 -o today.mp3 https://scouthutt.github.io/sermons/daily-reading/today.mp3 || rm -f today.mp3
exit 0
