import { UploadProvider } from "./provider/UploadProvider";
import { FileUploadTrigger } from "./FileUploadTrigger";
import type { FileUploadProps } from "./types";
import { buildAcceptAttribute, parseAllowedFileRules } from "./utils";
import { packageUploadIcons } from "./icons";
import { cn, mergeFileUploadClassNames } from "./libs/classNames";

export const FileUpload = ({
  uploadURL,
  headers,
  concurrency,
  requestTimeoutMs,
  form = "dropzone",
  className,
  acceptableFiles,
  multiple = true,
  renderPopup = true,
  labels,
  classNames: classNameOverrides,
  buttonText = "Upload Files",
  inputLabel = "Choose files",
  cardTitle = "Upload Files",
  cardSubtitle = "Upload files and track progress in real time.",
  dropzoneTitle = "Click to upload or drag and drop",
  dropzoneHint = "Any file type",
  onFileSuccess,
  onFileError,
  onAllComplete,
  onValidationError,
}: FileUploadProps) => {
  const accept = buildAcceptAttribute(acceptableFiles);
  const classNames = mergeFileUploadClassNames(classNameOverrides);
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
      classNames={classNames}
      allowedExtensions={allowedExtensions}
      allowedMimeTypes={allowedMimeTypes}
      onFileSuccess={(upload, xhr) => onFileSuccess?.(upload.file, xhr)}
      onFileError={(upload, reason, xhr) =>
        onFileError?.(upload.file, reason, xhr)
      }
      onAllComplete={onAllComplete}
      onValidationError={onValidationError}
    >
      <div className={cn(classNames.root)}>
        <FileUploadTrigger
          uploadURL={uploadURL}
          form={form}
          className={cn(className, classNames.trigger)}
          classNames={classNames}
          accept={accept}
          multiple={multiple}
          buttonText={buttonText}
          inputLabel={inputLabel}
          cardTitle={cardTitle}
          cardSubtitle={cardSubtitle}
          dropzoneTitle={dropzoneTitle}
          dropzoneHint={dropzoneHint}
        />
      </div>
    </UploadProvider>
  );
};
