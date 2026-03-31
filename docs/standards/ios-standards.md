# iOS Standards — Axiomic-ai Template
## Swift/SwiftUI + MVVM

## Architecture
- **SwiftUI** for all views
- **MVVM** with `@Observable` ViewModels
- **SwiftData** for local persistence
- **supabase-swift** for Auth + Realtime
- **Structured Concurrency** (async/await, actors)

## Project Structure
```
ios/{AppName}/
├── App/                    — @main entry, AppDelegate
├── Models/                 — @Model SwiftData models
├── ViewModels/             — @Observable ViewModels
├── Views/                  — SwiftUI views by feature
├── Services/
│   ├── APIClient.swift     — REST client (actor)
│   ├── AuthService.swift   — Supabase Auth
│   └── RealtimeService.swift
├── Utilities/              — Extensions, helpers
└── Resources/              — Assets, fonts
```

## Patterns
- One ViewModel per screen
- Services as singleton actors
- Repository pattern for data access
- Offline-first with SwiftData sync
- Preview providers for all views

## Dependencies (SPM)
- supabase-swift
- swift-collections (if needed)

## Testing
- XCTest for ViewModels
- Mock services via protocols
- SwiftUI previews as visual tests
