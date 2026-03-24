import type { UploadLabelsOverrides } from "./libs/labels";
import type { FileUploadClassNameOverrides } from "./libs/classNames";

export type FileUploadFormType = "dropzone" | "input" | "button";

export type AcceptableFiles = string | string[];

export interface FileUploadProps {
  uploadURL: string;
  headers?: Record<string, string>;
  concurrency?: number;
  requestTimeoutMs?: number;
  form?: FileUploadFormType;
  className?: string;
  classNames?: FileUploadClassNameOverrides;
  acceptableFiles?: AcceptableFiles;
  multiple?: boolean;
  renderPopup?: boolean;
  labels?: UploadLabelsOverrides;
  buttonText?: string;
  inputLabel?: string;
  cardTitle?: string;
  cardSubtitle?: string;
  dropzoneTitle?: string;
  dropzoneHint?: string;
  onFileSuccess?: (file: File, xhr: XMLHttpRequest) => void;
  onFileError?: (file: File, reason: string, xhr?: XMLHttpRequest) => void;
  onAllComplete?: (summary: {
    total: number;
    completed: number;
    failed: number;
    cancelled: boolean;
  }) => void;
  onValidationError?: (file: File, reason: string) => void;
}
