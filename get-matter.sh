#!/bin/sh
# Run once (needs internet) to bundle the physics engine locally for offline / Play Store builds.
mkdir -p vendor
curl -L -o vendor/matter.min.js https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js
echo "Saved vendor/matter.min.js"
