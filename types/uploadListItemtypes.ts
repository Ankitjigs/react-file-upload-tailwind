import type { FileUploadStatus } from "../context/UploadContext";
import type { UploadLabels } from "../libs/labels";

export interface UploadListItemActions {
  cancelFile: (id: string) => void;
  deleteFile: (id: string) => void;
  retryFile: (id: string, uploadUrl?: string) => Promise<void>;
}

export interface UploadListItemProps extends UploadListItemActions {
  upload: FileUploadStatus;
  labels: UploadLabels;
}

export const truncateDesktopFileName = (fileName: string) =>
  fileName.length > 30
    ? `${fileName.slice(0, 30)}...${fileName.slice(fileName.lastIndexOf("."))}`
    : fileName;

export const truncateMobileFileName = (fileName: string) =>
  fileName.length > 30
    ? `${fileName.slice(0, 30)}...${fileName.slice(fileName.lastIndexOf(".") + 1)}`
    : fileName;
