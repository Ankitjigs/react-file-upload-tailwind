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
  Omit<UploadLabels, "buttons"> & { buttons: Partial<UploadLabels["buttons"]> }
>;

export const defaultUploadLabels: UploadLabels = {
  uploadingFiles: (count) => `Uploading ${count} Files`,
  uploadingProgress: (progress) => `Uploading.. ${progress}%`,
  timeRemaining: (time) => `${time} Remaining`,
  resultsSubtitle: "Results will be processed & transcribed in few minutes.",
  yetToBeUploaded: "Yet to be uploaded.",
  uploadComplete: "Upload Complete",
  uploadCancelled: "Upload Cancelled",
  uploadFailed: "Upload Failed",
  uploadCancelledShort: "Upload Cancelled",
  uploadFailedShort: "Upload Failed",
  fileUploadFailedMessage: "File couldn't be uploaded. Please retry or remove it.",
  dialogCancelTitle: "Cancel Upload",
  dialogCancelMessage:
    "Some files are still uploading. Would you like to cancel the upload?",
  buttons: {
    minimize: "Minimize",
    maximize: "Maximize",
    cancel: "Cancel",
    clear: "Clear",
    close: "Close",
    cancelAll: "Cancel All",
    continueUpload: "Continue Upload",
    cancelUpload: "Cancel Upload",
    retryUpload: "Retry Upload",
    deleteUpload: "Delete Upload",
  },
};

export const mergeUploadLabels = (
  overrides?: UploadLabelsOverrides,
): UploadLabels => {
  if (!overrides) return defaultUploadLabels;

  return {
    ...defaultUploadLabels,
    ...overrides,
    buttons: {
      ...defaultUploadLabels.buttons,
      ...overrides.buttons,
    },
  };
};

