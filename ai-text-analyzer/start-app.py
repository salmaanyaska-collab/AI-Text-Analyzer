#!/usr/bin/env python3
"""
AI Text Analyzer - Simple Startup Script

This script starts both backend and frontend servers
"""

import subprocess
import sys
import os
import time
from pathlib import Path

def main():
    print("🤖 Starting AI Text Analyzer")
    print("📚 Simple AI • Easy to Understand • Portfolio Ready")
    print("=" * 60)
    
    # Check if we're in the right directory
    if not Path("backend/main.py").exists():
        print("❌ Please run this script from the ai-text-analyzer directory")
        sys.exit(1)
    
    print("🔄 Installing dependencies...")
    
    # Install backend dependencies
    try:
        subprocess.run([
            sys.executable, "-m", "pip", "install", "-r", "backend/requirements.txt"
        ], check=True, cwd=".")
        print("✅ Backend dependencies installed")
    except subprocess.CalledProcessError:
        print("⚠️ Backend dependency installation failed, but continuing...")
    
    # Install frontend dependencies
    try:
        subprocess.run(["npm", "install"], check=True, cwd="frontend")
        print("✅ Frontend dependencies installed")
    except subprocess.CalledProcessError:
        print("❌ Frontend dependency installation failed")
        print("Please make sure Node.js and npm are installed")
        sys.exit(1)
    
    print("\n🚀 Starting servers...")
    print("Backend:  http://localhost:8001")
    print("Frontend: http://localhost:3002")
    print("API Docs: http://localhost:8001/docs")
    print("=" * 60)
    print("Press Ctrl+C to stop both servers")
    print()
    
    # Start backend
    backend_process = subprocess.Popen([
        sys.executable, "-m", "uvicorn", "main:app", "--reload", "--host", "0.0.0.0", "--port", "8001"
    ], cwd="backend")
    
    # Wait a moment for backend to start
    time.sleep(2)
    
    # Start frontend
    frontend_process = subprocess.Popen([
        "npm", "run", "dev"
    ], cwd="frontend")
    
    try:
        # Wait for both processes
        backend_process.wait()
        frontend_process.wait()
    except KeyboardInterrupt:
        print("\n🛑 Stopping servers...")
        backend_process.terminate()
        frontend_process.terminate()
        print("✅ Servers stopped")

if __name__ == "__main__":
    main()