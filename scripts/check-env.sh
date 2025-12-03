#!/bin/bash
if [ -z "$EAS_BUILD" ]; then
  echo "🔍 Running environment check..."
  if ! solidarity check; then
    echo "❌ Environment check failed! Please fix the issues before continuing."
    echo "   This check ensures your development environment meets all requirements."
    exit 1
  fi
  echo "✅ Environment check passed!"
else
  echo "🏗 Running on EAS Build servers - skipping environment check"
fi

# Check git status
echo "Checking git status..."

# Fetch the latest from remote
if ! git fetch origin main:main 2>/dev/null; then
    echo "⚠️  Warning: Failed to fetch from remote. Are you connected to the internet?"
fi

# Get current branch name
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)

# Check if we're behind main
BEHIND=$(git rev-list HEAD..main --count 2>/dev/null)
AHEAD=$(git rev-list main..HEAD --count 2>/dev/null)

if [ "$BEHIND" -gt "0" ]; then
    echo "⚠️  Warning: Your branch ($CURRENT_BRANCH) is $BEHIND commit(s) behind main."
   # if [ "$AHEAD" -gt "0" ]; then
        # echo "Your branch is also $AHEAD commit(s) ahead of main."
        # echo "Consider rebasing with main to resolve this:"
        # echo "  git fetch origin main"
        # echo "  git rebase origin/main"
        # echo "⚠️  Note: Rebasing rewrites history. If you've already pushed this branch,"
        # echo "   you'll need to force push after rebasing (git push -f)."
    #else
        echo "Consider rebasing with main:"
        echo "  git fetch origin main"
        echo "  git rebase origin/main"
        echo "⚠️  Note: Rebasing rewrites history. If you've already pushed this branch,"
        echo "   you'll need to force push after rebasing (git push -f)."
    # fi
fi
