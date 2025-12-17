#!/bin/bash
set -e

# Project configuration
PROJECT_DIR="$HOME/Desktop/devops-project"
BRANCH_NAME="main"

# Move to project directory
cd "$PROJECT_DIR" || exit 1

# Initialize git repository if not already initialized
if [ ! -d ".git" ]; then
    git init
    git branch -M "$BRANCH_NAME"
    echo "Git repository initialized"
fi

# Stage all changes
git add .

# Commit only if there are staged changes
if git diff --cached --quiet; then
    echo "No changes to commit"
else
    git commit -m "Auto-commit: $(date)"
fi

# Verify remote origin exists
git remote get-url origin >/dev/null 2>&1 || {
    echo "Remote 'origin' not configured"
    exit 1
}

# Pull latest changes with rebase
git pull --rebase origin "$BRANCH_NAME" || echo "Nothing to pull"

# Push changes to remote repository
git push -u origin "$BRANCH_NAME"

echo "All done!"

