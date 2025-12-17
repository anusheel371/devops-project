#!/bin/bash

PROJECT_DIR="$HOME/Desktop/devops-project"
BRANCH_NAME="main"

echo "Changing directory to: $PROJECT_DIR"
cd "$PROJECT_DIR" || { echo "Directory not found!"; exit 1; }
sleep 1s


if [ ! -d ".git" ]; then
    git init
    echo "Initialized git repository"
    sleep 1s
fi

git add .
echo "Adding all files to staging area..."

echo "Showing current git status..."
git status
sleep 1s

git commit -m "New Changes"
echo "Committing changes..."
sleep 1s

git pull --rebase origin main
echo "Pulling the changes into local repo"
sleep 1s

git push -u origin "$BRANCH_NAME"
echo "Pushing changes to branch: $BRANCH_NAME"
sleep 1s

echo "Work Completed!"

