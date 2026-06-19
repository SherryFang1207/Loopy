# Use case: Horizontal image list

## Spec

A screen that lets the user build a small collection of photos from their device.

- A **title** and a short **prompt** ask the user to add at least one photo.
- Photos are shown in a **horizontally scrollable** row.
- A **"+" placeholder tile** always sits at the **end** of the row.
- Tapping the **"+"** asks **Take Photo** (camera) or **Choose from Library**; the
  chosen photo is added before the "+" (so "+" stays last).
- After adding, the row **auto-scrolls to the end** so the newest photo and the
  "+" tile are visible without manual scrolling.
- Tapping an **existing photo** removes it from the list.

### Acceptance checklist
- [ ] Empty state shows the title, prompt, and a single "+" tile.
- [ ] Tapping "+" shows a Take Photo / Choose from Library chooser.
- [ ] Library opens with no permission prompt (modern OS picker needs none).
- [ ] Camera asks permission (priming → system prompt), and a taken photo is added.
- [ ] A picked/taken photo appears in the row; "+" remains at the end.
- [ ] Adding auto-scrolls to the end; removing does NOT jump to the end.
- [ ] The row scrolls sideways once it overflows.
- [ ] Tapping a photo removes only that photo.
- [ ] Cancelling, denying, or blocking adds nothing and does not crash.

---

## Permissions & modern UX

Native features sit behind OS permissions. Knowing the **states** and the **best-practice
flow** is the point of this use case.

### The states (expo-image-picker)
| State | Meaning | What to do |
| --- | --- | --- |
| `undetermined` | never asked | show a **priming** explanation, then ask |
| `granted` (`accessPrivileges: 'all'`) | full access | proceed |
| `granted` (`accessPrivileges: 'limited'`, iOS) | only selected photos | proceed; the picker still works |
| `denied` + `canAskAgain: true` | said no, can re-ask | explain again, then re-ask |
| `denied` + `canAskAgain: false` | **blocked** | route to **system Settings** |

> A user **cancelling the picker** (`result.canceled`) is *not* a permission state —
> it just means "I didn't choose a photo this time."

### Why the library showed no prompt
`launchImageLibraryAsync` needs **no permission** on modern iOS (PHPicker) and Android
(system photo picker): the OS shows its own picker and the user selects out-of-process.
Zero friction is the best UX for picking existing photos — so we **don't ask at all** for
the library. The **camera** is different: it always needs permission, which is why we
added it here to demonstrate the full flow.

### Modern UX rules applied
- **Just-in-time:** ask when the user taps a feature, never on app launch.
- **Priming / soft-ask:** explain the value *before* the one-shot system dialog (on iOS
  you only get to ask once) so users say yes for the right reason.
- **Don't over-ask:** skip the permission entirely when the OS doesn't require it (library).
- **Handle "limited" gracefully:** `granted` is true for limited access — don't nag.
- **Never dead-end:** when **blocked**, offer **Open Settings** (`Linking.openSettings()`).
- **Respect "Not now":** degrade quietly; the user can try again later.

---

## Build log (how the reference example was built)

> Reference code lives in `src/examples/image-list/` (git-ignored) and runs as the
> `example-image-list` tab. Replicate these steps to understand the implementation.

### 1. Dependencies
```bash
npx expo install expo-image-picker
```
`expo install` (not `npm install`) picks the SDK-matched version. The **camera** APIs
(`launchCameraAsync`, `requestCameraPermissionsAsync`) ship in this **same** package — no
extra dependency. `expo-image` (rendering) and `react-native-safe-area-context` (safe area)
were already installed.

### 2. Permissions config (`app.json`)
Both permission strings live on the one `expo-image-picker` plugin entry in `expo.plugins`
(generates iOS `NSPhotoLibraryUsageDescription` + `NSCameraUsageDescription`; Android
`CAMERA` is handled by the plugin):
```json
[
  "expo-image-picker",
  {
    "photosPermission": "Looply needs access to your photos so you can add them to the list.",
    "cameraPermission": "Looply needs camera access so you can take a photo to add."
  }
]
```
Config plugins apply at startup → **restart the dev server** after this change.

### 3. File structure (modular, one responsibility per file)
```
src/examples/image-list/
├── index.tsx                     screen: title + prompt + <ImageList>
├── components/
│   ├── ImageList.tsx             horizontal FlatList; "+" footer; auto-scroll on add
│   ├── ImageTile.tsx             one photo; tap to remove
│   └── AddImageTile.tsx          the "+" placeholder; tap to add
├── hooks/
│   └── useImageList.ts           photos array + addImage/removeImage (orchestration)
└── lib/
    ├── chooseImageSource.ts      Alert chooser -> 'camera' | 'library' | null
    ├── pickFromLibrary.ts        library picker (NO permission needed)
    ├── takePhoto.ts              camera (gated by ensurePermission)
    └── permissionFlow.ts         REUSABLE permission gate (priming + Settings redirect)
```
Plus the route shim `src/app/example-image-list.tsx`:
```js
export { default } from '@/examples/image-list';
```

### 4. Key decisions (the "why")
- **Reusable permission gate.** `permissionFlow.ts` takes the feature's `getStatus`/
  `request` functions, so the same priming + Settings-redirect UX works for camera now and
  any feature later (location, mic…). It uses native `Alert` (standard, accessible).
- **Library vs camera split.** `pickFromLibrary.ts` deliberately has **no** permission call
  (best UX); `takePhoto.ts` runs through the gate. The chooser (`chooseImageSource.ts`) keeps
  the decision in one place.
- **Logic vs. UI split.** `lib/*` talk to the device, `useImageList` holds state, components
  hold layout — each file stays small and reusable.
- **Store `{ id, uri }`, not just the URI.** A unique `id` is a stable React key; without it,
  adding the same photo twice or using the array index would remove the wrong tile.
- **`ListFooterComponent` for the "+" tile** → always last, no manual array juggling.
- **Auto-scroll only on ADD.** `ImageList` tracks the previous count in a ref and calls
  `scrollToEnd` only when the list grew — so removing a photo doesn't jump to the end (the
  gotcha with the simpler `onContentSizeChange` approach).
- **`SafeAreaView` from `react-native-safe-area-context`**, not `react-native` (deprecated).
- **`expo-image` over RN `Image`** (faster, auto-caching). **No icon library** — "+" is text.

### 5. How to run / verify
1. `npx expo start` (restart after the `app.json` change), open the **example-image-list** tab.
2. Tap "+" → chooser appears. **Choose from Library** → picks with no prompt (works in a simulator).
3. **Take Photo** (use a **real device** — simulators have no camera): first time → priming
   alert → Continue → system camera prompt → allow → camera opens → photo added.
4. Deny camera, tap **Take Photo** again → **Open Settings** alert → opens the OS settings page.
5. Add several photos → the row auto-scrolls to the end each time; remove one → it does **not** jump.
6. Tap a photo → only that photo is removed.
