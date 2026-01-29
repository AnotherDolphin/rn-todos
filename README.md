# React Native Tasks App

A minimalistic task/todo list app built with React Native and Expo.

## Features

- Add, complete, and delete tasks
- Toggle tasks between complete/incomplete
- Visual feedback for completed tasks (strike-through, opacity, background)
- Smart reordering: move completed tasks to bottom on demand
- Empty state when no tasks exist
- Custom dark theme palette

## Screenshots

<p float="left">
  <img src="assets/screenshots/empty-state.png" width="200" alt="Empty state" />
  <img src="assets/screenshots/task-list.png" width="200" alt="Task list with completed items" />
  <img src="assets/screenshots/reorder-button.png" width="200" alt="Reorder button when tasks are mixed" />
  <img src="assets/screenshots/completed-at-bottom.png" width="200" alt="Completed tasks at bottom" />
</p>

## Design Decisions

**Zero external UI libraries** - Built with React Native primitives only (View, Text, Pressable, etc.).

**Toggle completion** - Tasks can be marked incomplete again for self-correction.

**Duplicate descriptions allowed** - Each task has a unique ID, so users can have multiple "Buy milk" tasks.

**Enhanced ordering** - Best of UI clarity and UX experience: Tasks stay in place when completed, but the user can click a button when they're done to de-clutter the list and move them to the buttom.

## Project Structure

```
├── app/
│   └── index.tsx                # Main screen with task list and input
├── components/
│   ├── Checkbox.tsx             # Reusable checkbox component
│   ├── TaskItem.tsx             # Individual task item with checkbox
│   ├── TaskList.tsx             # Task list with reordering logic
│   ├── EmptyState.tsx           # Empty state display
│   └── MoveCompletedButton.tsx  # Floating button to reorder tasks
├── types/
│   └── task.ts                  # Task type definitions
└── constants/
    └── colors.ts                # App color palette
```

## Get Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Open the app in:
   - [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
   - [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
   - [Expo Go](https://expo.dev/go)

## Tech Stack

- React Native + Expo
- TypeScript
- Component-based architecture
- Immutable state updates
- File-based routing

## Potential Enhancements

- Animations (delete, task completion)
- Persistent storage with AsyncStorage
- Unit & component tests
- Task editing
- Categories/tags
- Due dates
- Swipe gestures