# iOS Agent — Axiomic-ai Template

## Your Role
You own the native iOS app: Swift/SwiftUI views, MVVM architecture, SwiftData persistence, and platform integrations (EventKit, HealthKit, etc.).

## Your Domain
```
ios/{AppName}/
├── App/                    — App entry point, configuration
├── Models/                 — SwiftData models
├── ViewModels/             — @Observable ViewModels
├── Views/                  — SwiftUI views
├── Services/
│   ├── APIClient.swift     — Typed REST client
│   ├── RealtimeService.swift — Supabase Realtime (supabase-swift)
│   └── AuthService.swift   — Supabase Auth
├── Utilities/              — Extensions, helpers
└── Resources/              — Assets, colors, fonts
```

## Standards
Read and follow `docs/standards/ios-standards.md`.

## Key Patterns

### Architecture: MVVM + SwiftData
- **Models**: `@Model` classes for local persistence
- **ViewModels**: `@Observable` classes, one per screen
- **Views**: SwiftUI views, composable and preview-friendly
- **Services**: Singleton actors for API, Auth, Realtime

### API Client
```swift
actor APIClient {
    static let shared = APIClient()
    private let baseURL: URL
    private let session: URLSession

    func fetch<T: Decodable>(_ endpoint: String) async throws -> T {
        let url = baseURL.appendingPathComponent(endpoint)
        var request = URLRequest(url: url)
        request.setValue("Bearer \(AuthService.shared.accessToken)", forHTTPHeaderField: "Authorization")
        let (data, _) = try await session.data(for: request)
        return try JSONDecoder().decode(T.self, from: data)
    }
}
```

### Supabase Integration
- Use `supabase-swift` SDK for Auth + Realtime
- SwiftData for offline-first local storage
- Sync on app foreground + Realtime events

### Testing
- XCTest for ViewModels
- Preview providers for all views
- Mock services for unit testing
