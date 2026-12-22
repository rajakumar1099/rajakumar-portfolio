#!/usr/bin/env sh
# Deploy/update the portfolio on the home server.
# Usage: ./deploy.sh
set -e

cd "$(dirname "$0")"

if [ ! -f .env ]; then
  echo "Missing .env — copy .env.example to .env and paste your TUNNEL_TOKEN first."
  exit 1
fi

echo "Pulling latest code..."
git pull

echo "Building and starting containers..."
docker compose up -d --build

echo "Container status:"
docker compose ps

echo "Local health check:"
curl -fsSI http://127.0.0.1:8080 | head -n 1

echo "Done. Public site: https://rajakumar.pro"
