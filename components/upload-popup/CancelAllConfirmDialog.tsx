import type { UploadLabels } from "../../libs/labels";
import { useUpload } from "../../context/UploadContext";

interface CancelAllConfirmDialogProps {
  labels: UploadLabels;
  onCancelUpload: () => void;
  onContinue: () => void;
}

export const CancelAllConfirmDialog = ({
  labels,
  onCancelUpload,
  onContinue,
}: CancelAllConfirmDialogProps) => {
  const { icons } = useUpload();

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/35 px-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-4 shadow-xl">
        <div className="flex items-start gap-3">
          <img src={icons.warning} className="h-8 w-8" alt="warning" />
          <div>
            <div className="text-base font-semibold text-[#2a2a2a]">
              {labels.dialogCancelTitle}
            </div>
            <div className="mt-1 text-sm text-[#6b7280]">
              {labels.dialogCancelMessage}
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button
            className="rounded-lg bg-[#efefef] px-3 py-2 text-sm font-semibold text-[#2d2d2d]"
            onClick={onCancelUpload}
          >
            {labels.buttons.cancelUpload}
          </button>
          <button
            type="button"
            className="rounded-lg bg-[#3571de] px-3 py-2 text-sm font-semibold text-white"
            onClick={onContinue}
            aria-label={labels.buttons.continueUpload}
          >
            {labels.buttons.continueUpload}
          </button>
        </div>
      </div>
    </div>
  );
};
