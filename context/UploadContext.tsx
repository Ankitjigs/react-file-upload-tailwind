// UploadContext.tsx
import { createContext, useContext } from "react";
import type { UploadLabels } from "../libs/labels";
import type { UploadIcons } from "../libs/icons";
import type { FileUploadClassNames } from "../libs/classNames";

export interface FileUploadStatus {
  id: string;
  file: File;
  progress: number;
  timeRemaining: string;
  status: "pending" | "uploading" | "completed" | "error" | "cancelled";
}

export interface UploadContextType {
  uploads: FileUploadStatus[];
  isMinimized: boolean;
  isUploading: boolean;
  labels: UploadLabels;
  icons: UploadIcons;
  classNames: FileUploadClassNames;
  uploadFiles: (files: File[], uploadUrl?: string) => Promise<void>;
  setMinimized: (minimized: boolean) => void;
  closePopup: () => void;
  cancelUploads: () => void;
  cancelFile: (id: string) => void;
  deleteFile: (id: string) => void;
  retryFile: (id: string, uploadUrl?: string) => Promise<void>;
}

export const UploadContext = createContext<UploadContextType | undefined>(
  undefined,
);

export const useUpload = () => {
  const context = useContext(UploadContext);
  if (!context)
    throw new Error("useUpload must be used within an UploadProvider");
  return context;
};
