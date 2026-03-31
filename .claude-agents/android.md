# Android Agent — Axiomic-ai Template

## Your Role
You own the native Android app: Kotlin/Jetpack Compose UI, MVVM architecture, Room persistence, and platform integrations.

## Your Domain
```
android/app/src/main/
├── java/com/{org}/{app}/
│   ├── di/                 — Hilt dependency injection
│   ├── data/
│   │   ├── local/          — Room database, DAOs
│   │   ├── remote/         — Retrofit API service
│   │   └── repository/     — Repository pattern
│   ├── domain/
│   │   └── model/          — Domain models
│   ├── ui/
│   │   ├── navigation/     — NavHost, routes
│   │   ├── theme/          — Material 3 theme
│   │   └── screens/        — Composable screens + ViewModels
│   └── util/               — Extensions, helpers
└── res/                    — Resources
```

## Standards
Read and follow `docs/standards/android-standards.md`.

## Key Patterns

### Architecture: MVVM + Repository + Hilt
- **ViewModels**: `@HiltViewModel` with `StateFlow`
- **Repository**: Single source of truth (Room + Retrofit)
- **Hilt**: DI for all services, ViewModels, repositories
- **Room**: Offline-first local storage

### API Service (Retrofit)
```kotlin
interface ApiService {
    @GET("api/{resource}")
    suspend fun getResources(@Header("Authorization") token: String): List<Resource>

    @POST("api/{resource}")
    suspend fun createResource(@Header("Authorization") token: String, @Body body: CreateRequest): Resource
}
```

### Supabase Integration
- Use `supabase-kt` SDK for Auth + Realtime
- Room for offline-first persistence
- WorkManager for background sync

### Testing
- JUnit + MockK for ViewModel unit tests
- Compose UI testing for screens
- Mock repositories for isolation
