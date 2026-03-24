import type { ReactNode } from "react";
import { UploadProvider } from "./provider/UploadProvider";
import { packageUploadIcons } from "./icons";
import type { FileUploadStatus } from "./context/UploadContext";
import { mergeFileUploadClassNames } from "./libs/classNames";
import type { FileUploadClassNameOverrides } from "./libs/classNames";
import type { UploadLabelsOverrides } from "./libs/labels";
import { parseAllowedFileRules } from "./utils";
import type { AcceptableFiles } from "./types";

interface UploadSummary {
  total: number;
  completed: number;
  failed: number;
  cancelled: boolean;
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
  onAllComplete?: (summary: UploadSummary) => void;
}

export const FileUploadProvider = ({
  children,
  uploadURL,
  headers,
  concurrency,
  requestTimeoutMs,
  renderPopup = false,
  labels,
  classNames,
  acceptableFiles,
  maxFileSizeBytes,
  onValidationError,
  onFileSuccess,
  onFileError,
  onAllComplete,
}: FileUploadProviderProps) => {
  const mergedClassNames = mergeFileUploadClassNames(classNames);
  const { allowedExtensions, allowedMimeTypes } =
    parseAllowedFileRules(acceptableFiles);

  return (
    <UploadProvider
      renderPopup={renderPopup}
      uploadUrl={uploadURL}
      headers={headers}
      concurrency={concurrency}
      requestTimeoutMs={requestTimeoutMs}
      labels={labels}
      icons={packageUploadIcons}
      classNames={mergedClassNames}
      maxFileSizeBytes={maxFileSizeBytes}
      allowedExtensions={allowedExtensions}
      allowedMimeTypes={allowedMimeTypes}
      onValidationError={onValidationError}
      onFileSuccess={(upload: FileUploadStatus, xhr: XMLHttpRequest) =>
        onFileSuccess?.(upload.file, xhr)
      }
      onFileError={(
        upload: FileUploadStatus,
        reason: string,
        xhr?: XMLHttpRequest,
      ) => onFileError?.(upload.file, reason, xhr)}
      onAllComplete={onAllComplete}
    >
      {children}
    </UploadProvider>
  );
};
