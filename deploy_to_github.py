#!/usr/bin/env python3
"""
GitHub Deployment Script for Racketeers Badminton App
------------------------------------------------------
This script automates the process of:
1. Creating a new GitHub repository
2. Initializing local git repository
3. Pushing all code to GitHub

SECURITY: Store your token in environment variable, never hardcode it!
Set it with: set GITHUB_TOKEN=your_token_here (Windows)
         or: export GITHUB_TOKEN=your_token_here (Linux/Mac)
"""

import os
import subprocess
import requests
import sys
from pathlib import Path

# Configuration
REPO_NAME = "racketeers-badminton-app"
REPO_DESCRIPTION = "Ultimate Badminton Companion App - Player cards, match mixer, score tracker, and more!"
PRIVATE_REPO = False  # Set to True for private repository

# Get token from environment variable (SECURE METHOD)
GITHUB_TOKEN = os.environ.get("GITHUB_TOKEN")

# Colors for terminal output
class Colors:
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    RED = '\033[91m'
    BLUE = '\033[94m'
    BOLD = '\033[1m'
    END = '\033[0m'

def print_step(message):
    print(f"\n{Colors.BLUE}{Colors.BOLD}▶ {message}{Colors.END}")

def print_success(message):
    print(f"{Colors.GREEN}✓ {message}{Colors.END}")

def print_warning(message):
    print(f"{Colors.YELLOW}⚠ {message}{Colors.END}")

def print_error(message):
    print(f"{Colors.RED}✗ {message}{Colors.END}")

def run_command(command, capture_output=False):
    """Run a shell command and handle errors."""
    try:
        if capture_output:
            result = subprocess.run(command, shell=True, capture_output=True, text=True)
            return result.stdout.strip(), result.returncode
        else:
            result = subprocess.run(command, shell=True)
            return None, result.returncode
    except Exception as e:
        print_error(f"Command failed: {e}")
        return None, 1

def check_git_installed():
    """Check if git is installed."""
    _, code = run_command("git --version", capture_output=True)
    return code == 0

def get_github_username():
    """Get the authenticated user's GitHub username."""
    headers = {
        "Authorization": f"token {GITHUB_TOKEN}",
        "Accept": "application/vnd.github.v3+json"
    }
    response = requests.get("https://api.github.com/user", headers=headers)
    if response.status_code == 200:
        return response.json().get("login")
    return None

def create_github_repo(username):
    """Create a new GitHub repository."""
    headers = {
        "Authorization": f"token {GITHUB_TOKEN}",
        "Accept": "application/vnd.github.v3+json"
    }
    data = {
        "name": REPO_NAME,
        "description": REPO_DESCRIPTION,
        "private": PRIVATE_REPO,
        "auto_init": False
    }
    
    response = requests.post(
        "https://api.github.com/user/repos",
        headers=headers,
        json=data
    )
    
    if response.status_code == 201:
        return response.json()
    elif response.status_code == 422:
        # Repository might already exist
        print_warning(f"Repository '{REPO_NAME}' may already exist. Attempting to use existing repo...")
        return {"html_url": f"https://github.com/{username}/{REPO_NAME}"}
    else:
        print_error(f"Failed to create repository: {response.status_code}")
        print_error(response.json().get("message", "Unknown error"))
        return None

def init_git_repo():
    """Initialize git repository if not already initialized."""
    if not os.path.exists(".git"):
        print_step("Initializing Git repository...")
        run_command("git init")
        print_success("Git repository initialized")
    else:
        print_success("Git repository already exists")

def create_gitignore():
    """Create or update .gitignore file."""
    gitignore_content = """# Dependencies
node_modules/
.pnp/
.pnp.js

# Testing
coverage/

# Next.js
.next/
out/

# Production
build/
dist/

# Misc
.DS_Store
*.pem
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Vercel
.vercel

# TypeScript
*.tsbuildinfo
next-env.d.ts

# IDE
.idea/
.vscode/
*.swp
*.swo

# Python
__pycache__/
*.py[cod]
*.env
"""
    
    gitignore_path = Path(".gitignore")
    if not gitignore_path.exists():
        print_step("Creating .gitignore file...")
        with open(gitignore_path, "w") as f:
            f.write(gitignore_content)
        print_success(".gitignore created")
    else:
        print_success(".gitignore already exists")

def configure_git_remote(username):
    """Configure git remote origin."""
    remote_url = f"https://{GITHUB_TOKEN}@github.com/{username}/{REPO_NAME}.git"
    
    # Check if remote already exists
    output, _ = run_command("git remote -v", capture_output=True)
    
    if "origin" in str(output):
        print_step("Updating existing remote origin...")
        run_command(f'git remote set-url origin "{remote_url}"')
    else:
        print_step("Adding remote origin...")
        run_command(f'git remote add origin "{remote_url}"')
    
    print_success("Remote origin configured")

def commit_and_push():
    """Add all files, commit, and push to GitHub."""
    print_step("Adding all files to git...")
    run_command("git add .")
    
    print_step("Creating commit...")
    _, code = run_command('git commit -m "🏸 Initial commit: Racketeers Badminton App"')
    
    if code != 0:
        # Check if there's nothing to commit
        output, _ = run_command("git status --porcelain", capture_output=True)
        if not output:
            print_warning("No changes to commit. Repository is up to date.")
        else:
            print_error("Commit failed")
            return False
    
    print_step("Pushing to GitHub...")
    
    # First, try to set upstream and push
    _, code = run_command("git branch -M main")
    _, code = run_command("git push -u origin main")
    
    if code != 0:
        # Try force push if regular push fails
        print_warning("Regular push failed, trying with --force...")
        _, code = run_command("git push -u origin main --force")
        
    if code == 0:
        print_success("Code pushed successfully!")
        return True
    else:
        print_error("Push failed. You may need to resolve conflicts manually.")
        return False

def main():
    print(f"""
{Colors.BOLD}╔══════════════════════════════════════════════════════════╗
║     🏸 Racketeers - GitHub Deployment Script 🏸           ║
╚══════════════════════════════════════════════════════════╝{Colors.END}
    """)
    
    # Check for token
    if not GITHUB_TOKEN:
        print_error("GitHub token not found!")
        print(f"""
{Colors.YELLOW}Please set your GitHub token as an environment variable:{Colors.END}

  Windows (Command Prompt):
    set GITHUB_TOKEN=your_github_personal_access_token

  Windows (PowerShell):
    $env:GITHUB_TOKEN="your_github_personal_access_token"

  Linux/Mac:
    export GITHUB_TOKEN=your_github_personal_access_token

Then run this script again.
        """)
        sys.exit(1)
    
    # Check if git is installed
    if not check_git_installed():
        print_error("Git is not installed. Please install git first.")
        sys.exit(1)
    print_success("Git is installed")
    
    # Get GitHub username
    print_step("Authenticating with GitHub...")
    username = get_github_username()
    if not username:
        print_error("Failed to authenticate with GitHub. Check your token.")
        sys.exit(1)
    print_success(f"Authenticated as: {username}")
    
    # Create GitHub repository
    print_step(f"Creating GitHub repository '{REPO_NAME}'...")
    repo_info = create_github_repo(username)
    if not repo_info:
        sys.exit(1)
    print_success(f"Repository ready: {repo_info.get('html_url', f'https://github.com/{username}/{REPO_NAME}')}")
    
    # Initialize local git repo
    init_git_repo()
    
    # Create .gitignore
    create_gitignore()
    
    # Configure remote
    configure_git_remote(username)
    
    # Commit and push
    success = commit_and_push()
    
    if success:
        print(f"""
{Colors.GREEN}{Colors.BOLD}
╔══════════════════════════════════════════════════════════╗
║              🎉 Deployment Successful! 🎉                ║
╚══════════════════════════════════════════════════════════╝{Colors.END}

{Colors.BOLD}Your repository is now live at:{Colors.END}
{Colors.BLUE}https://github.com/{username}/{REPO_NAME}{Colors.END}

{Colors.BOLD}Next steps:{Colors.END}
1. Visit your repository on GitHub
2. Set up Vercel deployment for hosting
3. Share your app with the badminton community! 🏸
        """)
    else:
        print(f"""
{Colors.YELLOW}
Deployment completed with some issues.
Please check the output above for details.
{Colors.END}
        """)

if __name__ == "__main__":
    # Change to the project directory
    script_dir = Path(__file__).parent.absolute()
    os.chdir(script_dir)
    
    main()

