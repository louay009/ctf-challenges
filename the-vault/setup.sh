#!/bin/bash

# The Vault CTF Challenge Setup Script

echo "🔐 Setting up The Vault CTF Challenge..."
echo "================================================"

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    exit 1
fi

echo "✅ Python 3 found"

# Install dependencies
echo "📦 Installing Python dependencies..."
pip3 install -r requirements.txt

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create data directory
mkdir -p data
echo "✅ Data directory created"

# Set permissions
chmod +x exploit_tools.py
chmod +x timing_attack.py
chmod +x solution.py

echo "✅ File permissions set"

# Initialize database (will be created on first run)
echo "🗄️  Database will be initialized on first run"

echo ""
echo "🎯 The Vault CTF Challenge Setup Complete!"
echo "================================================"
echo ""
echo "To start the challenge:"
echo "  python3 app.py"
echo ""
echo "To test exploits:"
echo "  python3 exploit_tools.py"
echo ""
echo "To run timing attacks:"
echo "  python3 timing_attack.py"
echo ""
echo "To see the complete solution:"
echo "  python3 solution.py"
echo ""
echo "Challenge will be available at: http://localhost:5000"
echo ""
echo "Difficulty: ⭐⭐⭐⭐⭐ (Extremely Hard)"
echo "Flag format: CTF{...}"
echo ""
echo "Good luck! 🍀"
