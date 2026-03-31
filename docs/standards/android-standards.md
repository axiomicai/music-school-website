# Android Standards — Axiomic-ai Template
## Kotlin + Jetpack Compose + MVVM

## Architecture
- **Jetpack Compose** for all UI
- **MVVM** with Hilt DI
- **Room** for local persistence
- **Retrofit** for API calls
- **supabase-kt** for Auth + Realtime
- **Kotlin Coroutines + Flow** for async

## Project Structure
```
android/app/src/main/java/com/{org}/{app}/
├── di/                     — Hilt modules
├── data/
│   ├── local/              — Room DB, DAOs
│   ├── remote/             — Retrofit services
│   └── repository/         — Repository implementations
├── domain/model/           — Domain models
├── ui/
│   ├── navigation/         — NavHost, routes
│   ├── theme/              — Material 3 theme
│   └── screens/            — Composables + ViewModels
└── util/                   — Extensions
```

## Patterns
- `@HiltViewModel` with `StateFlow` for state
- Repository as single source of truth
- Offline-first with Room + background sync
- WorkManager for scheduled tasks
- Material 3 dynamic theming

## Dependencies (Gradle)
- Hilt, Room, Retrofit, OkHttp
- supabase-kt
- Kotlin Serialization
- Coil (images)

## Testing
- JUnit + MockK for ViewModels
- Compose UI tests
- Mock repositories
