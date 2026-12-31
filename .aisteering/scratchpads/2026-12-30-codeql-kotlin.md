# CodeQL Java/Kotlin setup

GitHub CodeQL default setup started on 2026-12-30. Its Java/Kotlin job could not detect a build command from the monorepo root. Kotlin analysis requires a build. The other completed language jobs succeeded, while JavaScript/TypeScript and Swift were still running when this note was written.

Do not replace automatic language detection with an explicit language list only to suppress this job. GitHub's default-setup API rejects `rust` in that list, although automatic detection ran Rust successfully. A future CodeQL advanced workflow could supply the Android build steps needed for Kotlin, after those steps are verified locally and in CI.
