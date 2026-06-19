> **BrainSync Context Pumper** 🧠
> Dynamically loaded for active file: `.buckconfig` (Domain: **Generic Logic**)

### 📐 Generic Logic Conventions & Fixes
- **[problem-fix] problem-fix in .gitignore**: File updated (external): .gitignore

Content summary (66 lines):
# OSX
#
.DS_Store

# Xcode
#
build/
*.pbxuser
!default.pbxuser
*.mode1v3
!default.mode1v3
*.mode2v3
!default.mode2v3
*.perspectivev3
!default.perspectivev3
xcuserdata
*.xccheckout
*.moved-aside
DerivedData
*.hmap
*.ipa
*.xcuserstate
project.xcworkspace

# Android/IntelliJ
#
build/
.idea
.gradle
local.properties
*.iml
*.hprof

# node.js
#
node_modules/
npm-debug.log
yarn-error.log

# BUCK
buck-out/
\.buckd/
*.keystore
!debug.keystore

# Bundle artifacts
*.jsbundle

# CocoaPods
/ios/Pods/

# Expo

- **[discovery] 3 potentially unused files detected**: These files are not imported by any other file in the codebase and may be dead code:
  • supabase.ts
  • useauthstore.ts
  • theme.ts

Consider verifying if they are entry points, dynamically required, or can be safely removed.
