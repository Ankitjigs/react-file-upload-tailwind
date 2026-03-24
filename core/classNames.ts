export interface FileUploadClassNames {
  root: string;
  trigger: string;
  triggerDropzone: string;
  triggerInput: string;
  triggerButton: string;
  popupOverlay: string;
  popupContainer: string;
  popupMinimized: string;
  popupActionPrimary: string;
  popupActionSecondary: string;
}

export type FileUploadClassNameOverrides = Partial<FileUploadClassNames>;

export const defaultFileUploadClassNames: FileUploadClassNames = {
  root: "",
  trigger: "",
  triggerDropzone: "",
  triggerInput: "",
  triggerButton: "",
  popupOverlay: "",
  popupContainer: "",
  popupMinimized: "",
  popupActionPrimary: "",
  popupActionSecondary: "",
};

export const mergeFileUploadClassNames = (
  overrides?: FileUploadClassNameOverrides,
): FileUploadClassNames => ({
  ...defaultFileUploadClassNames,
  ...overrides,
});

export const cn = (...parts: Array<string | undefined | false | null>) =>
  parts.filter(Boolean).join(" ");
