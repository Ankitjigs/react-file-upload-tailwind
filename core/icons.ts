import { packageUploadIcons } from "../icons";

export interface UploadIcons {
  artImport: string;
  cancelAll: string;
  cancelHover: string;
  maximize: string;
  minimize: string;
  retry: string;
  upload: string;
  uploadDelete: string;
  uploadDone: string;
  warning: string;
}

export type UploadIconOverrides = Partial<UploadIcons>;

export const defaultUploadIcons: UploadIcons = packageUploadIcons;

export const mergeUploadIcons = (overrides?: UploadIconOverrides): UploadIcons => ({
  ...defaultUploadIcons,
  ...overrides,
});
