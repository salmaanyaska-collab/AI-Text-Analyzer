#!/usr/bin/env python3
"""
Simple AI Text Analyzer Startup Script
Handles errors gracefully and provides clear instructions
"""

import subprocess
import sys
import os
import time
from pathlib import Path

def check_requirements():
    """Check if required tools are installed"""
    print("🔍 Checking requirements...")
    
    # Check Python
    try:
        python_version = subprocess.run([sys.executable, "--version"], 
                                      capture_output=True, text=True)
        print(f"✅ Python: {python_version.stdout.strip()}")
    except:
        print("❌ Python not found")
        return False
    
    # Check Node.js
    try:
        node_version = subprocess.run(["node", "--version"], 
                                    capture_output=True, text=True)
        print(f"✅ Node.js: {node_version.stdout.strip()}")
    except:
        print("❌ Node.js not found. Please install Node.js from https://nodejs.org/")
        return False
    
    # Check npm
    try:
        npm_version = subprocess.run(["npm", "--version"], 
                                   capture_output=True, text=True)
        print(f"✅ npm: {npm_version.stdout.strip()}")
    except:
        print("❌ npm not found")
        return False
    
    return True

def install_dependencies():
    """Install dependencies with error handling"""
    print("\n📦 Installing dependencies...")
    
    # Backend dependencies
    print("Installing backend dependencies...")
    try:
        subprocess.run([
            sys.executable, "-m", "pip", "install", 
            "fastapi", "uvicorn", "python-multipart", "python-dotenv"
        ], check=True, capture_output=True)
        print("✅ Backend dependencies installed")
    except subprocess.CalledProcessError as e:
        print(f"⚠️ Backend dependency installation had issues, but continuing...")
    
    # Frontend dependencies
    print("Installing frontend dependencies...")
    try:
        subprocess.run(["npm", "install"], 
                      cwd="frontend", check=True, capture_output=True)
        print("✅ Frontend dependencies installed")
    except subprocess.CalledProcessError as e:
        print(f"❌ Frontend dependency installation failed: {e}")
        return False
    
    return True

def start_servers():
    """Start both servers with error handling"""
    print("\n🚀 Starting AI Text Analyzer...")
    print("Backend:  http://localhost:8001")
    print("Frontend: http://localhost:3002")
    print("API Docs: http://localhost:8001/docs")
    print("=" * 50)
    print("Press Ctrl+C to stop both servers")
    print()
    
    backend_process = None
    frontend_process = None
    
    try:
        # Start backend
        print("Starting backend server...")
        backend_process = subprocess.Popen([
            sys.executable, "-m", "uvicorn", "main:app", 
            "--reload", "--host", "0.0.0.0", "--port", "8001"
        ], cwd="backend")
        
        # Wait for backend to start
        time.sleep(3)
        
        # Start frontend
        print("Starting frontend server...")
        frontend_process = subprocess.Popen([
            "npm", "run", "dev"
        ], cwd="frontend")
        
        print("\n🎉 Both servers started successfully!")
        print("🌐 Open your browser and go to: http://localhost:3002")
        print("\n💡 Try the example texts or paste your own content!")
        
        # Wait for processes
        try:
            backend_process.wait()
        except KeyboardInterrupt:
            pass
            
    except KeyboardInterrupt:
        print("\n🛑 Stopping servers...")
    except Exception as e:
        print(f"❌ Error starting servers: {e}")
    finally:
        # Clean up processes
        if backend_process:
            backend_process.terminate()
        if frontend_process:
            frontend_process.terminate()
        print("✅ Servers stopped")

def main():
    """Main function"""
    print("🤖 AI Text Analyzer - Simple & Beautiful")
    print("=" * 50)
    
    # Check if we're in the right directory
    if not Path("backend/main.py").exists():
        print("❌ Please run this script from the ai-text-analyzer directory")
        print("   Make sure you have the following structure:")
        print("   ai-text-analyzer/")
        print("   ├── backend/")
        print("   ├── frontend/")
        print("   └── start-simple.py")
        sys.exit(1)
    
    # Check requirements
    if not check_requirements():
        print("\n❌ Requirements check failed")
        print("Please install the missing requirements and try again")
        sys.exit(1)
    
    # Install dependencies
    if not install_dependencies():
        print("\n❌ Dependency installation failed")
        sys.exit(1)
    
    # Start servers
    start_servers()

if __name__ == "__main__":
    main()