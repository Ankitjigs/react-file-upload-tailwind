// UploadProvider.tsx

import { useState, useCallback, useRef } from "react";
import { UploadContext } from "../context/UploadContext";
import type { FileUploadStatus } from "../context/UploadContext";
import { UploadPopupUI } from "../components/UploadPopupUI";
import { mergeUploadLabels, type UploadLabelsOverrides } from "../libs/labels";
import { mergeUploadIcons, type UploadIconOverrides } from "../libs/icons";
import {
  mergeFileUploadClassNames,
  type FileUploadClassNameOverrides,
} from "../libs/classNames";

interface UploadSummary {
  total: number;
  completed: number;
  failed: number;
  cancelled: boolean;
}

interface UploadExecutionScope {
  uploadBatchId?: number;
  retryToken?: number;
}

interface UploadValidationResult {
  isValid: boolean;
  reason?: string;
}

interface UploadAttemptResult {
  success: boolean;
  transient: boolean;
  aborted: boolean;
  stale: boolean;
}

interface UploadProviderProps {
  children: React.ReactNode;
  renderPopup?: boolean;
  uploadUrl?: string;
  headers?: Record<string, string>;
  concurrency?: number;
  requestTimeoutMs?: number;
  labels?: UploadLabelsOverrides;
  icons?: UploadIconOverrides;
  classNames?: FileUploadClassNameOverrides;
  maxFileSizeBytes?: number;
  allowedMimeTypes?: string[];
  allowedExtensions?: string[];
  onValidationError?: (file: File, reason: string) => void;
  onFileSuccess?: (upload: FileUploadStatus, xhr: XMLHttpRequest) => void;
  onFileError?: (
    upload: FileUploadStatus,
    reason: string,
    xhr?: XMLHttpRequest,
  ) => void;
  onAllComplete?: (summary: UploadSummary) => void;
}

const formatTime = (timeLeftMs: number) => {
  if (!isFinite(timeLeftMs) || timeLeftMs < 0) return "Calculating...";
  const minutes = Math.floor(timeLeftMs / 60000);
  const seconds = Math.floor((timeLeftMs % 60000) / 1000);
  return minutes >= 1 ? `${minutes} min ${seconds} sec` : `${seconds} sec`;
};

const createUploadId = () => {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return Math.random().toString(36).substring(2);
};

const isTransientStatus = (status: number) => status >= 500 || status === 429;

export const UploadProvider: React.FC<UploadProviderProps> = ({
  children,
  renderPopup = true,
  uploadUrl,
  headers,
  concurrency = 2,
  requestTimeoutMs = 0,
  labels: labelsOverrides,
  icons: iconOverrides,
  classNames: classNameOverrides,
  maxFileSizeBytes,
  allowedMimeTypes,
  allowedExtensions,
  onValidationError,
  onFileSuccess,
  onFileError,
  onAllComplete,
}) => {
  const labels = mergeUploadLabels(labelsOverrides);
  const icons = mergeUploadIcons(iconOverrides);
  const classNames = mergeFileUploadClassNames(classNameOverrides);

  const [uploads, setUploads] = useState<FileUploadStatus[]>([]);
  const [isMinimized, setMinimized] = useState(false);
  const [isClosed, setClosed] = useState(false);
  const xhrRefs = useRef<Record<string, XMLHttpRequest>>({});
  const lastProgressUpdateAtRef = useRef<Record<string, number>>({});
  const lastProgressPercentRef = useRef<Record<string, number>>({});
  const activeRetryTokenRef = useRef<Record<string, number>>({});
  const isQueueCancelledRef = useRef(false);
  const activeBatchIdRef = useRef(0);
  const lastUploadUrlRef = useRef(uploadUrl ?? "");

  const validateFile = useCallback(
    (file: File): UploadValidationResult => {
      if (maxFileSizeBytes && file.size > maxFileSizeBytes) {
        return {
          isValid: false,
          reason: `File exceeds max size ${Math.round(maxFileSizeBytes / (1024 * 1024))}MB`,
        };
      }

      if (allowedMimeTypes?.length && !allowedMimeTypes.includes(file.type)) {
        return {
          isValid: false,
          reason: "File type is not allowed",
        };
      }

      if (allowedExtensions?.length) {
        const extension = file.name.includes(".")
          ? (file.name.split(".").pop()?.toLowerCase() ?? "")
          : "";
        const normalizedAllowed = allowedExtensions.map((ext) =>
          ext.replace(/^\./, "").toLowerCase(),
        );

        if (!normalizedAllowed.includes(extension)) {
          return {
            isValid: false,
            reason: "File extension is not allowed",
          };
        }
      }

      return { isValid: true };
    },
    [allowedExtensions, allowedMimeTypes, maxFileSizeBytes],
  );

  const resolveUploadUrl = useCallback(
    (overrideUrl?: string) => {
      const resolved =
        overrideUrl?.trim() ||
        uploadUrl?.trim() ||
        lastUploadUrlRef.current?.trim();
      return resolved ?? "";
    },
    [uploadUrl],
  );

  const executeUpload = useCallback(
    async (
      uploadItem: FileUploadStatus,
      resolvedUploadUrl: string,
      scope?: UploadExecutionScope,
    ) => {
      const isUploadBatchStale =
        scope?.uploadBatchId !== undefined &&
        activeBatchIdRef.current !== scope.uploadBatchId;
      const isRetryStale =
        scope?.retryToken !== undefined &&
        activeRetryTokenRef.current[uploadItem.id] !== scope.retryToken;

      if (isQueueCancelledRef.current || isUploadBatchStale || isRetryStale) {
        return false;
      }

      setUploads((prev) =>
        prev.map((u) =>
          u.id === uploadItem.id
            ? {
                ...u,
                status: "uploading",
                progress: 0,
                timeRemaining: "Calculating...",
              }
            : u,
        ),
      );

      const executeAttempt = () =>
        new Promise<UploadAttemptResult>((resolve) => {
          const formData = new FormData();
          formData.append("file", uploadItem.file);

          const xhr = new XMLHttpRequest();
          xhrRefs.current[uploadItem.id] = xhr;
          const startTime = Date.now();

          const isExecutionStale = () => {
            const staleUploadBatch =
              scope?.uploadBatchId !== undefined &&
              activeBatchIdRef.current !== scope.uploadBatchId;
            const staleRetry =
              scope?.retryToken !== undefined &&
              activeRetryTokenRef.current[uploadItem.id] !== scope.retryToken;
            return (
              staleUploadBatch || staleRetry || isQueueCancelledRef.current
            );
          };

          xhr.upload.addEventListener("progress", (event) => {
            if (isExecutionStale()) return;
            if (!event.lengthComputable) return;

            const percent = Math.round((event.loaded / event.total) * 100);
            const speed = event.loaded / Math.max(1, Date.now() - startTime);
            const timeLeft = (event.total - event.loaded) / speed;
            const now = Date.now();
            const lastUpdatedAt =
              lastProgressUpdateAtRef.current[uploadItem.id] ?? 0;
            const lastPercent =
              lastProgressPercentRef.current[uploadItem.id] ?? -1;
            const percentChanged = percent !== lastPercent;
            const shouldUpdateNow =
              percent >= 100 ||
              lastPercent < 0 ||
              now - lastUpdatedAt >= 100 ||
              (percentChanged && now - lastUpdatedAt >= 50);

            if (!shouldUpdateNow) return;
            lastProgressUpdateAtRef.current[uploadItem.id] = now;
            lastProgressPercentRef.current[uploadItem.id] = percent;

            setUploads((prev) =>
              prev.map((u) =>
                u.id === uploadItem.id && u.status === "uploading"
                  ? {
                      ...u,
                      progress: percent,
                      timeRemaining: formatTime(timeLeft),
                    }
                  : u,
              ),
            );
          });

          xhr.addEventListener("load", () => {
            if (isExecutionStale()) {
              delete xhrRefs.current[uploadItem.id];
              delete lastProgressUpdateAtRef.current[uploadItem.id];
              delete lastProgressPercentRef.current[uploadItem.id];
              resolve({
                success: false,
                transient: false,
                aborted: false,
                stale: true,
              });
              return;
            }

            const isSuccess = xhr.status >= 200 && xhr.status < 300;

            if (isSuccess) {
              setUploads((prev) =>
                prev.map((u) => {
                  if (u.id !== uploadItem.id || u.status !== "uploading")
                    return u;
                  return {
                    ...u,
                    status: "completed",
                    progress: 100,
                    timeRemaining: "Complete",
                  };
                }),
              );
            }

            delete xhrRefs.current[uploadItem.id];
            delete lastProgressUpdateAtRef.current[uploadItem.id];
            delete lastProgressPercentRef.current[uploadItem.id];

            if (isSuccess) {
              onFileSuccess?.(uploadItem, xhr);
            }

            resolve({
              success: isSuccess,
              transient: !isSuccess && isTransientStatus(xhr.status),
              aborted: false,
              stale: false,
            });
          });

          xhr.addEventListener("error", () => {
            if (isExecutionStale()) {
              delete xhrRefs.current[uploadItem.id];
              delete lastProgressUpdateAtRef.current[uploadItem.id];
              delete lastProgressPercentRef.current[uploadItem.id];
              resolve({
                success: false,
                transient: false,
                aborted: false,
                stale: true,
              });
              return;
            }

            delete xhrRefs.current[uploadItem.id];
            delete lastProgressUpdateAtRef.current[uploadItem.id];
            delete lastProgressPercentRef.current[uploadItem.id];
            resolve({
              success: false,
              transient: true,
              aborted: false,
              stale: false,
            });
          });

          xhr.addEventListener("timeout", () => {
            delete xhrRefs.current[uploadItem.id];
            delete lastProgressUpdateAtRef.current[uploadItem.id];
            delete lastProgressPercentRef.current[uploadItem.id];
            resolve({
              success: false,
              transient: true,
              aborted: false,
              stale: false,
            });
          });

          xhr.addEventListener("abort", () => {
            delete xhrRefs.current[uploadItem.id];
            delete lastProgressUpdateAtRef.current[uploadItem.id];
            delete lastProgressPercentRef.current[uploadItem.id];
            resolve({
              success: false,
              transient: false,
              aborted: true,
              stale: false,
            });
          });

          xhr.open("POST", resolvedUploadUrl);
          xhr.timeout = requestTimeoutMs > 0 ? requestTimeoutMs : 0;

          if (headers) {
            Object.entries(headers).forEach(([key, value]) => {
              xhr.setRequestHeader(key, value);
            });
          }

          xhr.send(formData);
        });

      const result = await executeAttempt();

      if (result.stale) {
        return false;
      }

      if (result.success) {
        delete activeRetryTokenRef.current[uploadItem.id];
        return true;
      }

      setUploads((prev) =>
        prev.map((u) =>
          u.id === uploadItem.id && u.status === "uploading"
            ? { ...u, status: "error", timeRemaining: "Upload failed" }
            : u,
        ),
      );

      onFileError?.(
        uploadItem,
        result.aborted ? "Upload aborted" : "Upload failed",
      );

      delete activeRetryTokenRef.current[uploadItem.id];
      return false;
    },
    [headers, onFileError, onFileSuccess, requestTimeoutMs],
  );

  const uploadFiles = useCallback(
    async (files: File[], uploadUrlOverride?: string) => {
      if (!files.length) return;

      const validatedFiles = files.map((file) => ({
        file,
        validation: validateFile(file),
      }));
      const validFiles = validatedFiles.filter(
        ({ validation }) => validation.isValid,
      );
      const invalidFiles = validatedFiles.filter(
        ({ validation }) => !validation.isValid,
      );

      const newUploads = validFiles.map(({ file }) => ({
        id: createUploadId(),
        file,
        progress: 0,
        timeRemaining: "Calculating...",
        status: "pending" as const,
      }));

      const invalidUploads = invalidFiles.map(({ file, validation }) => ({
        id: createUploadId(),
        file,
        progress: 0,
        timeRemaining: validation.reason ?? "Invalid file",
        status: "error" as const,
      }));

      if (invalidUploads.length > 0) {
        invalidFiles.forEach(({ file, validation }) => {
          onValidationError?.(file, validation.reason ?? "Invalid file");
        });
      }

      setUploads((prev) => [...prev, ...invalidUploads, ...newUploads]);
      setMinimized(false);
      setClosed(false);

      if (!newUploads.length) return;

      const resolvedUploadUrl = resolveUploadUrl(uploadUrlOverride);
      if (!resolvedUploadUrl) {
        setUploads((prev) =>
          prev.map((u) =>
            newUploads.some((newUpload) => newUpload.id === u.id)
              ? {
                  ...u,
                  status: "error",
                  timeRemaining: "Missing upload URL",
                }
              : u,
          ),
        );

        newUploads.forEach((item) => {
          onFileError?.(item, "Missing upload URL");
        });
        return;
      }

      lastUploadUrlRef.current = resolvedUploadUrl;
      isQueueCancelledRef.current = false;
      const batchId = activeBatchIdRef.current + 1;
      activeBatchIdRef.current = batchId;

      const workerCount = Math.max(1, Math.min(concurrency, newUploads.length));
      const results: boolean[] = [];
      let currentIndex = 0;

      const worker = async () => {
        while (
          !isQueueCancelledRef.current &&
          activeBatchIdRef.current === batchId
        ) {
          const index = currentIndex;
          currentIndex += 1;

          if (index >= newUploads.length) return;

          const uploadItem = newUploads[index];
          const isSuccess = await executeUpload(uploadItem, resolvedUploadUrl, {
            uploadBatchId: batchId,
          });
          results.push(isSuccess);
        }
      };

      await Promise.all(Array.from({ length: workerCount }, worker));

      onAllComplete?.({
        total: newUploads.length,
        completed: results.filter(Boolean).length,
        failed: results.filter((result) => !result).length,
        cancelled: isQueueCancelledRef.current,
      });
    },
    [
      concurrency,
      executeUpload,
      onAllComplete,
      onFileError,
      onValidationError,
      resolveUploadUrl,
      validateFile,
    ],
  );

  const cancelFile = useCallback((id: string) => {
    const activeXhr = xhrRefs.current[id];
    if (activeXhr) {
      activeXhr.abort();
      delete xhrRefs.current[id];
      delete lastProgressUpdateAtRef.current[id];
      delete lastProgressPercentRef.current[id];
      delete activeRetryTokenRef.current[id];
    }

    setUploads((prev) =>
      prev.map((u) =>
        u.id === id
          ? {
              ...u,
              status: "cancelled",
              progress: 0,
              timeRemaining: "Cancelled",
            }
          : u,
      ),
    );
  }, []);

  const deleteFile = useCallback((id: string) => {
    const activeXhr = xhrRefs.current[id];
    if (activeXhr) {
      activeXhr.abort();
      delete xhrRefs.current[id];
      delete lastProgressUpdateAtRef.current[id];
      delete lastProgressPercentRef.current[id];
      delete activeRetryTokenRef.current[id];
    }

    setUploads((prev) => prev.filter((u) => u.id !== id));
  }, []);

  const retryFile = useCallback(
    async (id: string, uploadUrlOverride?: string) => {
      const uploadItem = uploads.find((u) => u.id === id);
      if (!uploadItem) return;

      const resolvedUploadUrl = resolveUploadUrl(uploadUrlOverride);
      if (!resolvedUploadUrl) {
        setUploads((prev) =>
          prev.map((u) =>
            u.id === id
              ? {
                  ...u,
                  status: "error",
                  timeRemaining: "Missing upload URL",
                }
              : u,
          ),
        );
        onFileError?.(uploadItem, "Missing upload URL");
        return;
      }

      lastUploadUrlRef.current = resolvedUploadUrl;
      isQueueCancelledRef.current = false;
      const retryToken = (activeRetryTokenRef.current[id] ?? 0) + 1;
      activeRetryTokenRef.current[id] = retryToken;
      await executeUpload(uploadItem, resolvedUploadUrl, { retryToken });
    },
    [executeUpload, onFileError, resolveUploadUrl, uploads],
  );

  const cancelUploads = useCallback(() => {
    isQueueCancelledRef.current = true;
    activeBatchIdRef.current += 1;

    Object.entries(xhrRefs.current).forEach(([id, xhr]) => {
      if (xhr?.abort) {
        xhr.abort();
      }
      delete xhrRefs.current[id];
      delete lastProgressUpdateAtRef.current[id];
      delete lastProgressPercentRef.current[id];
      delete activeRetryTokenRef.current[id];
    });

    setUploads([]);
    setClosed(false);
  }, []);

  const closePopup = useCallback(() => {
    setClosed(true);
    setMinimized(false);
  }, []);

  const isUploading = uploads.some(
    (u) => u.status === "uploading" || u.status === "pending",
  );

  return (
    <UploadContext.Provider
      value={{
        uploads,
        isMinimized,
        isUploading,
        labels,
        icons,
        classNames,
        uploadFiles,
        setMinimized,
        closePopup,
        cancelUploads,
        cancelFile,
        deleteFile,
        retryFile,
      }}
    >
      {children}
      {renderPopup && uploads.length > 0 && !isClosed && <UploadPopupUI />}
    </UploadContext.Provider>
  );
};
