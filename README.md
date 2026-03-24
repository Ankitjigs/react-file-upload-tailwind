# react-file-upload-tailwind

Tailwind-first React file upload component with popup progress UI.

## Install

```bash
npm i react-file-upload-tailwind
```

Peer deps required:

- `react` / `react-dom` (>= 18)
- `tailwindcss` (>= 3)

## Styling Behavior

This package ships prebuilt Tailwind-generated CSS and auto-loads it from the package entry.
You do not need to add manual `content`/`@source` configuration just to make default UI work.

If you override UI using your own Tailwind utility classes (`className` / `classNames` props),
those custom classes still need to exist in your app's own Tailwind build.

## Usage

```tsx
import { FileUpload } from "react-file-upload-tailwind";

export default function Page() {
  return (
    <FileUpload
      uploadURL="https://www.test-url.com/upload"
      form="dropzone"
      className="mt-4"
      acceptableFiles={[".pdf", ".docx", "image/*"]}
    />
  );
}
```

## Composable API

You can compose trigger + popup manually.

```tsx
import {
  FileUploadProvider,
  FileUploadTrigger,
  FileUploadPopup,
} from "react-file-upload-tailwind";

export default function Page() {
  return (
    <FileUploadProvider
      uploadURL="https://www.test-url.com/upload"
      renderPopup={false}
      acceptableFiles={[".pdf", ".docx", "image/*"]}
    >
      <FileUploadTrigger
        form="dropzone"
        dropzoneTitle="Click to upload or drag and drop"
        dropzoneHint="Any file type"
        inputLabel="Choose files"
        buttonText="Upload Files"
        multiple
        classNames={{
          root: "",
          trigger: "mt-4",
          triggerDropzone: "",
          triggerInput: "",
          triggerButton: "",
          popupOverlay: "",
          popupContainer: "",
          popupMinimized: "",
          popupActionPrimary: "",
          popupActionSecondary: "",
        }}
      />
      <FileUploadPopup />
    </FileUploadProvider>
  );
}
```

Also exported:

- `useFileUpload()` for custom UI flows
- `FileUploadProvider`
- `FileUploadTrigger`
- `FileUploadPopup`

## Props

- `uploadURL: string` required
- `form?: "dropzone" | "input" | "button"` default `"dropzone"`
- `className?: string` extra classes for trigger
- `classNames?: Partial<FileUploadClassNames>` slot class overrides
- `acceptableFiles?: string | string[]` extensions/mime rules
- `multiple?: boolean` default `true`
- `renderPopup?: boolean` default `true`
- `concurrency?: number` default `2`
- `requestTimeoutMs?: number` default `0`
- `headers?: Record<string, string>`
- callbacks:
  - `onFileSuccess`
  - `onFileError`
  - `onAllComplete`
  - `onValidationError`
