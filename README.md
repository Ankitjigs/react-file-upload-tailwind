# react-file-upload-tailwind

Tailwind-first React file upload component with popup progress UI.

## Scrennshots
<img width="1920" height="869" alt="screenshot-original-1774364721252" src="https://github.com/user-attachments/assets/d72cc5b0-210f-42d2-aa6f-dbb4d027af63" />
<img width="1920" height="869" alt="screenshot-original-1774364810207" src="https://github.com/user-attachments/assets/3c7fd57b-04a8-4ad6-b965-7f8778c65086" />
<img width="1920" height="869" alt="screenshot-original-1774364823103" src="https://github.com/user-attachments/assets/5e9f4222-334c-437f-8dd2-1e9aae21abb4" />
<img width="1920" height="869" alt="screenshot-original-1774364845386" src="https://github.com/user-attachments/assets/5e226c0a-bacb-40b8-a4e7-c6be4eccfca8" />
<img width="1920" height="869" alt="screenshot-original-1774364763716" src="https://github.com/user-attachments/assets/6e0df8c6-89f3-432e-a4be-3d9db28e1aaf" />
<img width="250" height="747" alt="screenshot-original-1774364863632" src="https://github.com/user-attachments/assets/f904e871-c7df-4942-b8ef-1225cc13d691" />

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
