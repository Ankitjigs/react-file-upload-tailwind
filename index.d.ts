import type { ComponentType, ReactNode } from "react";

export type FileUploadFormType = "dropzone" | "input" | "button";
export type AcceptableFiles = string | string[];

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

export interface UploadLabels {
  uploadingFiles: (count: number) => string;
  uploadingProgress: (progress: number) => string;
  timeRemaining: (time: string) => string;
  resultsSubtitle: string;
  yetToBeUploaded: string;
  uploadComplete: string;
  uploadCancelled: string;
  uploadFailed: string;
  uploadCancelledShort: string;
  uploadFailedShort: string;
  fileUploadFailedMessage: string;
  dialogCancelTitle: string;
  dialogCancelMessage: string;
  buttons: {
    minimize: string;
    maximize: string;
    cancel: string;
    clear: string;
    close: string;
    cancelAll: string;
    continueUpload: string;
    cancelUpload: string;
    retryUpload: string;
    deleteUpload: string;
  };
}

export type UploadLabelsOverrides = Partial<
  Omit<UploadLabels, "buttons"> & {
    buttons: Partial<UploadLabels["buttons"]>;
  }
>;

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

export const FileUpload: ComponentType<FileUploadProps>;

export interface FileUploadStatus {
  id: string;
  file: File;
  progress: number;
  timeRemaining: string;
  status: "pending" | "uploading" | "completed" | "error" | "cancelled";
}

export interface FileUploadContextValue {
  uploads: FileUploadStatus[];
  isMinimized: boolean;
  isUploading: boolean;
  labels: UploadLabels;
  uploadFiles: (files: File[], uploadUrl?: string) => Promise<void>;
  setMinimized: (minimized: boolean) => void;
  closePopup: () => void;
  cancelUploads: () => void;
  cancelFile: (id: string) => void;
  deleteFile: (id: string) => void;
  retryFile: (id: string, uploadUrl?: string) => Promise<void>;
}

export interface FileUploadProviderProps {
  children: ReactNode;
  uploadURL?: string;
  headers?: Record<string, string>;
  concurrency?: number;
  requestTimeoutMs?: number;
  renderPopup?: boolean;
  labels?: UploadLabelsOverrides;
  classNames?: FileUploadClassNameOverrides;
  acceptableFiles?: AcceptableFiles;
  maxFileSizeBytes?: number;
  onValidationError?: (file: File, reason: string) => void;
  onFileSuccess?: (file: File, xhr: XMLHttpRequest) => void;
  onFileError?: (file: File, reason: string, xhr?: XMLHttpRequest) => void;
  onAllComplete?: (summary: {
    total: number;
    completed: number;
    failed: number;
    cancelled: boolean;
  }) => void;
}

export interface FileUploadTriggerProps {
  uploadURL?: string;
  form: FileUploadFormType;
  className?: string;
  accept?: string;
  multiple: boolean;
  classNames?: FileUploadClassNames;
  buttonText: string;
  inputLabel: string;
  cardTitle: string;
  cardSubtitle: string;
  dropzoneTitle: string;
  dropzoneHint: string;
}

export const FileUploadProvider: ComponentType<FileUploadProviderProps>;
export const FileUploadTrigger: ComponentType<FileUploadTriggerProps>;
export const FileUploadPopup: ComponentType;
export function useFileUpload(): FileUploadContextValue;
