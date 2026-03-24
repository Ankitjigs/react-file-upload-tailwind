import packageStylesheetContent from "./styles/tailwind.css?inline";

const PACKAGE_STYLE_ID = "react-file-upload-tailwind-stylesheet";

if (typeof document !== "undefined" && !document.getElementById(PACKAGE_STYLE_ID)) {
  const style = document.createElement("style");
  style.id = PACKAGE_STYLE_ID;
  style.textContent = packageStylesheetContent;
  document.head.appendChild(style);
}

export { FileUpload } from "./FileUpload";
export { FileUploadProvider } from "./FileUploadProvider";
export { FileUploadTrigger } from "./FileUploadTrigger";
export { FileUploadPopup } from "./FileUploadPopup";
export { useFileUpload } from "./useFileUpload";
