# App Plan and Implementation Notes

## Overview
Build a cross-platform productivity app that can be installed as an Android APK and later published in an app store. The app should include an AI chatbot, dynamic task planning, scheduling, screen-time monitoring, installed-app detection, custom pages, and a daily Bible verse on the home screen.

## Best Framework
Use Flutter as the main framework.

Why Flutter:
- One codebase for Android APK and app store release.
- Strong UI control for a feature-rich app.
- Good performance and mature ecosystem.
- Easy to pair with Firebase or Supabase for backend services.

## Suggested Architecture
- Mobile app frontend: Flutter.
- Backend: Firebase or Supabase.
- AI chatbot: Backend API connected to an LLM.
- Notifications: Firebase Cloud Messaging plus local notifications.
- Bible verse source: Licensed scripture API.
- Android usage data: Usage stats APIs with explicit user consent.

## Core Features
### 1. Home Page
- Shows a daily Bible verse.
- Verse changes every day.
- Cache the verse locally for offline/fast loading.

### 2. Dynamic Task List
- Users can add tasks with due dates and times.
- Send reminders when tasks are due.
- Support recurring tasks.
- Reorder and prioritize tasks.

### 3. Calendar Scheduling
- Daily, weekly, and monthly calendar views.
- Link tasks to calendar events.
- Support reminders and time blocks.

### 4. AI Chatbot
- Helps create tasks from natural language.
- Summarizes plans and schedules.
- Suggests routines, focus blocks, or task breakdowns.
- Can also help generate custom pages.

### 5. Screen Time Monitor
- Shows daily app usage.
- Displays time spent in each app.
- Requires Android usage access permission.

### 6. Newly Installed Apps
- Detect when a new app is installed.
- Log installation date and app name.
- Must be implemented carefully with privacy disclosure.

### 7. Custom Pages
- Let users create their own pages or lists.
- Examples: gym tasks, food recipes, study plans, habits.
- Support editable sections, checklist items, and notes.

## Recommended Build Phases
### Phase 1: MVP
- Home page with daily Bible verse.
- Task list with reminders.
- Calendar scheduling.
- Basic AI chatbot.
- Custom pages.

### Phase 2: Productivity Expansion
- Recurring tasks.
- Rich notifications.
- Search and filtering.
- Cloud sync (optional data backup, no Google Account login required).

### Phase 3: Android Monitoring Features
- Screen-time monitor.
- Installed-app tracking.
- Permission handling and privacy screens.

### Phase 4: Release Readiness
- Testing.
- Bug fixing.
- Performance tuning.
- Privacy policy and store compliance.
- APK build and app store submission.

## Android UsageStatsManager in Flutter
To read screen-time data on Android, use the special permission `PACKAGE_USAGE_STATS`.

Important points:
- It is not a normal runtime permission.
- The user must grant it manually in Android settings.
- You should show an explanation screen before sending the user to settings.
- After returning, check whether access was granted before querying data.

Suggested workflow:
1. Add `PACKAGE_USAGE_STATS` to `AndroidManifest.xml`.
2. Show a short explanation screen.
3. Open Android Usage Access settings.
4. Re-check permission status.
5. Query app usage data.
6. Handle denial gracefully.

## Flutter Permission Example
Use a Flutter package such as `usage_stats` or `package_usage_stats` to simplify the Android integration.

Example flow:
- Open Usage Access settings.
- Query usage stats once permission is granted.
- Display results in a screen-time dashboard.

## Best Data Stack
| Layer | Recommendation |
|---|---|
| Frontend | Flutter |
| State management | Riverpod or Bloc |
| Backend | Firebase or Supabase |
| Notifications | Firebase Cloud Messaging + local notifications |
| AI chatbot | LLM API through your backend |
| Bible verses | Scripture API |
| Usage stats | Android UsageStatsManager |

## Privacy and Policy Notes
- Screen-time and app-install tracking are sensitive features.
- Make them opt-in and clearly explain why they are needed.
- Add a privacy policy before release.
- Ensure the app still works well even if the user denies those permissions.
- Review Google Play policies before publishing.

## Practical Recommendation
Start with the MVP first. Build the task planner, calendar, Bible verse home screen, and AI chatbot before adding screen-time and installed-app monitoring. That keeps the first release simpler and reduces permission and policy risk.
