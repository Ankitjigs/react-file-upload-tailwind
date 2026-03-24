import type { FileUploadStatus } from "../context/UploadContext";
import type { UploadLabels } from "./labels";

export interface UploadVisualState {
  isAllCompleted: boolean;
  isAllCancelled: boolean;
  hasErrors: boolean;
  minimizedHeading: string;
  secondaryActionLabel: string;
}

export const deriveUploadVisualState = (
  uploads: FileUploadStatus[],
  isUploading: boolean,
  labels: UploadLabels,
): UploadVisualState => {
  const totalFiles = uploads.length;
  const isAllCompleted =
    totalFiles > 0 && uploads.every((upload) => upload.status === "completed");
  const isAllCancelled =
    totalFiles > 0 && uploads.every((upload) => upload.status === "cancelled");
  const hasErrors = uploads.some((upload) => upload.status === "error");

  const minimizedHeading = isUploading
    ? labels.uploadingFiles(totalFiles)
    : isAllCancelled
      ? labels.uploadCancelled
      : hasErrors
        ? labels.uploadFailed
        : labels.uploadComplete;

  const secondaryActionLabel = isUploading
    ? labels.buttons.cancel
    : isAllCompleted
      ? labels.buttons.close
      : labels.buttons.clear;

  return {
    isAllCompleted,
    isAllCancelled,
    hasErrors,
    minimizedHeading,
    secondaryActionLabel,
  };
};

