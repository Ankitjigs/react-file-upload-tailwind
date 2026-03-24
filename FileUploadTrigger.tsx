import { useRef, useState } from "react";
import { useUpload } from "./context/UploadContext";
import type { FileUploadFormType } from "./types";
import { packageUploadIcons } from "./icons";
import type { FileUploadClassNames } from "./libs/classNames";
import { defaultFileUploadClassNames } from "./libs/classNames";
import { cn } from "./libs/classNames";

interface FileUploadTriggerProps {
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

export const FileUploadTrigger = ({
  uploadURL,
  form,
  className = "",
  accept,
  multiple,
  classNames,
  buttonText,
  inputLabel,
  cardTitle,
  cardSubtitle,
  dropzoneTitle,
  dropzoneHint,
}: FileUploadTriggerProps) => {
  const { uploadFiles } = useUpload();
  const resolvedClassNames = classNames ?? defaultFileUploadClassNames;
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFiles = async (files: File[]) => {
    if (!files.length) return;
    await uploadFiles(files, uploadURL);
  };

  const onInputChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    await handleFiles(files);
  };

  if (form === "input") {
    return (
      <label
        className={cn(
          "inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#2c2c2c]",
          className,
          resolvedClassNames.triggerInput,
        )}
      >
        <span>{inputLabel}</span>
        <input
          ref={inputRef}
          type="file"
          className="block"
          accept={accept}
          multiple={multiple}
          onChange={onInputChange}
        />
      </label>
    );
  }

  if (form === "button") {
    return (
      <div
        className={cn(
          "inline-block",
          className,
          resolvedClassNames.triggerButton,
        )}
      >
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="appearance-none border-0 rounded-md bg-[#3571de] px-4 py-2 text-sm font-semibold text-white"
        >
          {buttonText}
        </button>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept}
          multiple={multiple}
          onChange={onInputChange}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full rounded-[18px] border border-[#d8dee8] bg-white p-5 shadow-[0_2px_8px_rgba(16,24,40,0.06)] md:p-7",
        className,
        resolvedClassNames.trigger,
      )}
    >
      <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
        <div className="mb-4 flex h-[56px] w-[56px] items-center justify-center rounded-[14px] bg-[#eef3ff]">
          <img
            src={packageUploadIcons.upload}
            alt="Upload icon"
            className="h-7 w-7"
          />
        </div>
        <h2 className="text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0f2448] md:text-[36px]">
          {cardTitle}
        </h2>
        <p className="mt-2 text-[15px] leading-[1.45] text-[#55688c] md:text-[16px]">
          {cardSubtitle}
        </p>

        <div
          role="button"
          tabIndex={0}
          className={cn(
            "mt-7 w-full rounded-2xl border-2 border-dashed p-6 transition-colors md:p-8",
            isDragging
              ? "border-[#3571de] bg-[#f0f6ff]"
              : "border-[#cfdaed] bg-[#f8fbff]",
            resolvedClassNames.triggerDropzone,
          )}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={async (event) => {
            event.preventDefault();
            setIsDragging(false);
            await handleFiles(Array.from(event.dataTransfer.files ?? []));
          }}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
          aria-label={dropzoneTitle}
        >
          <div className="mb-3 flex justify-center">
            <img
              src={packageUploadIcons.artImport}
              alt="File icon"
              className="h-10 w-10"
            />
          </div>
          <div className="text-[22px] font-semibold leading-[1.2] text-[#0f2448] md:text-[24px]">
            {dropzoneTitle}
          </div>
          <div className="mt-2 text-[13px] font-medium tracking-[0.04em] text-[#7b8fb2] md:text-[14px]">
            {dropzoneHint}
          </div>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={onInputChange}
      />
    </div>
  );
};
