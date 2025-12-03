#!/usr/bin/env node
/**
 * Cross-platform environment check script
 * Replaces check-env.sh for Windows compatibility
 */

const { execSync } = require("child_process")
const { existsSync } = require("fs")

function runCommand(command, options = {}) {
  try {
    return execSync(command, { encoding: "utf8", stdio: "pipe", ...options })
  } catch (error) {
    console.error("Error running command:", command, error)
    return null
  }
}

function main() {
  // Skip check on EAS Build servers
  if (process.env.EAS_BUILD) {
    console.log("🏗 Running on EAS Build servers - skipping environment check")
    return
  }

  console.log("🔍 Running environment check...")

  // Check if solidarity is available
  console.log("🔍 Running solidarity check...")
  const solidarityCheck = runCommand("solidarity check")
  if (solidarityCheck === null) {
    console.log("❌ Environment check failed! Please fix the issues before continuing.")
    console.log("   This check ensures your development environment meets all requirements.")
    process.exit(1)
  }

  // Check if solidarity check passed (it returns 0 on success)
  try {
    execSync("solidarity check", { stdio: "inherit" })
    console.log("✅ Environment check passed!")
  } catch (error) {
    console.error("Error running command:", "solidarity check", error)
    console.log("❌ Environment check failed! Please fix the issues before continuing.")
    console.log("   This check ensures your development environment meets all requirements.")
    process.exit(1)
  }

  // Check git status
  console.log("Checking git status...")

  // Check if we're in a git repository
  if (!existsSync(".git")) {
    // Not a git repo, skip git checks
    return
  }

  // Fetch the latest from remote
  const fetchResult = runCommand("git fetch origin main:main 2>&1")
  if (fetchResult === null || fetchResult.includes("fatal:")) {
    console.log("⚠️  Warning: Failed to fetch from remote. Are you connected to the internet?")
  }

  // Get current branch name
  const currentBranch = runCommand("git rev-parse --abbrev-ref HEAD")
  if (!currentBranch) {
    // Can't determine branch, skip
    return
  }

  // Check if we're behind main
  const behind = runCommand("git rev-list HEAD..main --count")
  const ahead = runCommand("git rev-list main..HEAD --count")

  if (behind && parseInt(behind.trim(), 10) > 0) {
    const behindCount = parseInt(behind.trim(), 10)
    console.log(`⚠️  Warning: Your branch (${currentBranch.trim()}) is ${behindCount} commit(s) behind main.`)
    console.log("Consider rebasing with main:")
    console.log("  git fetch origin main")
    console.log("  git rebase origin/main")
    console.log("⚠️  Note: Rebasing rewrites history. If you've already pushed this branch,")
    console.log("   you'll need to force push after rebasing (git push -f).")
  }
}

main()

