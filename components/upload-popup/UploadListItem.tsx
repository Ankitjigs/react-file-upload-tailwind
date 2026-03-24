import { memo, useState } from "react";
import { useUpload } from "../../context/UploadContext";
import { CircularProgressBar } from "./CircularProgressBar";
import { Tooltip } from "../ui/Tooltip";
import {
  truncateDesktopFileName,
  truncateMobileFileName,
  type UploadListItemProps,
} from "../../types/uploadListItemtypes";

const iconButtonBase =
  "appearance-none border-0 !bg-transparent bg-transparent p-0 m-0 leading-none cursor-pointer";

const DesktopUploadListItemComponent = ({
  upload,
  labels,
  cancelFile,
  deleteFile,
  retryFile,
}: UploadListItemProps) => {
  const { icons } = useUpload();
  const [isCircleHovered, setIsCircleHovered] = useState(false);
  const isComplete = upload.status === "completed";
  const isError = upload.status === "error";
  const isCancelled = upload.status === "cancelled";
  const truncatedName = truncateDesktopFileName(upload.file.name);

  return (
    <div>
      <div className="flex items-end justify-between text-sm text-[#2c2c2c]">
        <div className="min-w-0 flex flex-col gap-1 flex-1 text-left">
          <Tooltip content={upload.file.name} side="top">
            <div className="truncate font-medium text-[#2c2c2c] max-w-full">
              {truncatedName}
            </div>
          </Tooltip>

          {!isComplete && !isCancelled && !isError && (
            <div className="flex items-center">
              <div className="mr-[26px] text-xs text-[#888]">
                {labels.uploadingProgress(upload.progress)}
              </div>
              <div className="pl-4 text-xs text-[#888]">
                {upload.progress === 0
                  ? labels.yetToBeUploaded
                  : labels.timeRemaining(upload.timeRemaining)}
              </div>
            </div>
          )}

          {isError && (
            <div className="text-xs text-[#ff0000]">
              {labels.uploadFailedShort}
            </div>
          )}
          {isCancelled && (
            <div className="text-xs text-[#ff0000]">
              {labels.uploadCancelledShort}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          {upload.status === "uploading" || upload.status === "pending" ? (
            <Tooltip content={labels.buttons.cancelUpload} side="top">
              <div
                className="relative flex h-7 w-7 min-w-7 items-center justify-center"
                onMouseEnter={() => setIsCircleHovered(true)}
                onMouseLeave={() => setIsCircleHovered(false)}
              >
                <CircularProgressBar
                  progress={upload.progress}
                  size={28}
                  className={`transition-opacity duration-200 ${isCircleHovered ? "opacity-20" : "opacity-100"}`}
                />
                <button
                  type="button"
                  className={`${iconButtonBase} absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-200`}
                  style={{
                    opacity: isCircleHovered ? 1 : 0,
                    pointerEvents: isCircleHovered ? "auto" : "none",
                  }}
                  onClick={() => cancelFile(upload.id)}
                  aria-label={labels.buttons.cancelUpload}
                >
                  <img
                    src={icons.cancelHover}
                    alt="Cancel"
                    className="h-7 w-7 rounded-full"
                  />
                </button>
              </div>
            </Tooltip>
          ) : (
            <div className="relative flex h-7 w-7 min-w-7 items-center justify-center">
              {(upload.status === "error" || upload.status === "cancelled") && (
                <Tooltip content={labels.buttons.retryUpload} side="top">
                  <button
                    type="button"
                    className={`${iconButtonBase} flex h-7 w-7 min-w-7 items-center justify-center rounded-full transition-all duration-200 hover:bg-indigo-50!`}
                    onClick={() => retryFile(upload.id)}
                    aria-label={labels.buttons.retryUpload}
                  >
                    <img src={icons.retry} alt="Retry" className="h-7 w-7" />
                  </button>
                </Tooltip>
              )}

              {isComplete && (
                <img
                  src={icons.uploadDone}
                  alt="upload_done"
                  className="h-7 w-7"
                />
              )}
            </div>
          )}

          {!isComplete && (
            <Tooltip content={labels.buttons.deleteUpload} side="top">
              <button
                type="button"
                className={`${iconButtonBase} flex h-7 w-7 min-w-7 items-center justify-center rounded-md transition-all duration-200 hover:bg-red-100!`}
                onClick={() => deleteFile(upload.id)}
                aria-label={labels.buttons.deleteUpload}
              >
                <img
                  src={icons.uploadDelete}
                  alt="Delete"
                  className="h-7 w-7"
                />
              </button>
            </Tooltip>
          )}
        </div>
      </div>
      <hr className="my-[12.5px] h-px w-full border-none bg-[#dadada]" />
    </div>
  );
};

export const DesktopUploadListItem = memo(DesktopUploadListItemComponent);

const MobileUploadListItemComponent = ({
  upload,
  labels,
  cancelFile,
  deleteFile,
  retryFile,
}: UploadListItemProps) => {
  const { icons } = useUpload();
  const isComplete = upload.status === "completed";
  const isError = upload.status === "error";
  const isCancelled = upload.status === "cancelled";
  const truncatedName = truncateMobileFileName(upload.file.name);

  return (
    <div className="border-b border-slate-200 py-3 last:border-b-0">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1 flex flex-col gap-1">
          <Tooltip
            content={upload.file.name}
            side="top"
            className="max-w-[80vw] break-all text-center"
          >
            <div className="line-clamp-2 text-sm font-medium text-[#2a2a2a] text-left">
              {truncatedName}
            </div>
          </Tooltip>

          {!isError && !isCancelled && !isComplete && (
            <div className="flex items-center gap-2 text-xs text-[#8f8f8f]">
              <span>{labels.uploadingProgress(upload.progress)}</span>
              <span>
                {upload.timeRemaining === "0s"
                  ? labels.yetToBeUploaded
                  : labels.timeRemaining(upload.timeRemaining)}
              </span>
            </div>
          )}

          {isError && (
            <div className="text-xs text-[#ff0000]">
              {labels.fileUploadFailedMessage}
            </div>
          )}
          {isCancelled && (
            <div className="text-xs text-[#ff0000]">
              {labels.uploadCancelledShort}
            </div>
          )}
        </div>

        <div className="flex h-9 w-[74px] items-center justify-end gap-2">
          {!isComplete && !isError && !isCancelled && (
            <>
              <Tooltip content={labels.buttons.cancelUpload} side="top">
                <button
                  type="button"
                  className={`${iconButtonBase} flex h-7 w-7 items-center justify-center rounded-md`}
                  onClick={() => cancelFile(upload.id)}
                  aria-label={labels.buttons.cancelUpload}
                >
                  <img
                    src={icons.cancelHover}
                    alt="upload_cancel"
                    className="h-6 w-6"
                  />
                </button>
              </Tooltip>
              <div className="flex h-7 w-7 items-center justify-center">
                <CircularProgressBar progress={upload.progress} size={28} />
              </div>
            </>
          )}

          {isComplete && (
            <div className="flex h-7 w-7 items-center justify-center">
              <img
                src={icons.uploadDone}
                alt="upload_done"
                className="h-7 w-7"
              />
            </div>
          )}

          {(isError || isCancelled) && (
            <>
              <Tooltip content={labels.buttons.retryUpload} side="top">
                <button
                  type="button"
                  className={`${iconButtonBase} flex h-7 w-7 items-center justify-center rounded-md`}
                  onClick={() => retryFile(upload.id)}
                  aria-label={labels.buttons.retryUpload}
                >
                  <img src={icons.retry} alt="retry" className="h-7 w-7" />
                </button>
              </Tooltip>
              <Tooltip content={labels.buttons.deleteUpload} side="top">
                <button
                  type="button"
                  className={`${iconButtonBase} flex h-7 w-7 items-center justify-center rounded-md`}
                  onClick={() => deleteFile(upload.id)}
                  aria-label={labels.buttons.deleteUpload}
                >
                  <img
                    src={icons.uploadDelete}
                    alt="delete"
                    className="h-7 w-7"
                  />
                </button>
              </Tooltip>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const MobileUploadListItem = memo(MobileUploadListItemComponent);
