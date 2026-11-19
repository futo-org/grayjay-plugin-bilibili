#!/bin/sh
set -eu

sh "$(dirname "$0")/publish-r2.sh" Bilibili build/BiliBiliConfig.json BiliBiliConfig.json build/BiliBiliScript.js build/BiliBiliIcon.png
