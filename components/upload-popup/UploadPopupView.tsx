import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useUpload } from "../../context/UploadContext";
import { CancelAllConfirmDialog } from "./CancelAllConfirmDialog";
import { DesktopUploadListItem, MobileUploadListItem } from "./UploadListItem";
import { deriveUploadVisualState } from "../../libs/status";
import { cn } from "../../libs/classNames";

const isMobileViewport = () =>
  typeof window !== "undefined" ? window.innerWidth <= 600 : false;

const actionButtonBase =
  "appearance-none border-0 !bg-[#e8e8e8] bg-[#e8e8e8] rounded-md px-4 py-2 text-sm font-medium text-[#2c2c2c] cursor-pointer transition-colors hover:!bg-[#d4d4d4] hover:bg-[#d4d4d4]";

const iconButtonBase =
  "appearance-none border-0 !bg-transparent bg-transparent p-0 m-0 leading-none cursor-pointer";

export const UploadPopupView = () => {
  const {
    uploads,
    isMinimized,
    isUploading,
    labels,
    icons,
    classNames,
    setMinimized,
    closePopup,
    cancelUploads,
    cancelFile,
    deleteFile,
    retryFile,
  } = useUpload();

  const [isMobile, setIsMobile] = useState(isMobileViewport);
  const [showCancelAllConfirm, setShowCancelAllConfirm] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const popupRef = useRef<HTMLDivElement | null>(null);
  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: "easeOut" as const };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleResize = () => setIsMobile(isMobileViewport());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMinimized || uploads.length === 0) return;

    const container = popupRef.current;
    if (!container) return;
    container.focus();

    const getFocusable = () => {
      const selector =
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
      return Array.from(
        container.querySelectorAll<HTMLElement>(selector),
      ).filter((el) => !el.hasAttribute("disabled"));
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePopup();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    container.addEventListener("keydown", handleKeyDown);
    return () => container.removeEventListener("keydown", handleKeyDown);
  }, [closePopup, isMinimized, uploads.length]);

  if (uploads.length === 0) return null;

  const totalFiles = uploads.length;
  const visualState = deriveUploadVisualState(uploads, isUploading, labels);

  const handleSecondaryAction = () => {
    if (isUploading) {
      cancelUploads();
      return;
    }

    if (visualState.isAllCompleted) {
      closePopup();
      return;
    }

    cancelUploads();
  };

  if (isMinimized && isMobile) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="mini-mobile"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={transition}
          className={cn(
            "fixed bottom-[5%] left-1/2 z-[1000] w-[90%] -translate-x-1/2 rounded-t-[12px] rounded-b-none bg-white px-6 py-5 shadow-[0_0_24px_rgba(0,0,0,0.16)]",
            classNames.popupMinimized,
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="text-xl font-bold text-[#2c2c2c]">
                {visualState.minimizedHeading}
              </div>
              {isUploading && <div className="rfu-dot-flashing" />}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                className={iconButtonBase}
                onClick={() => setMinimized(false)}
                aria-label={labels.buttons.maximize}
                title={labels.buttons.maximize}
              >
                <img src={icons.maximize} alt="Maximize" className="h-5 w-5" />
              </button>
              <button
                type="button"
                className={iconButtonBase}
                title={labels.buttons.cancelAll}
                onClick={() => setShowCancelAllConfirm(true)}
                aria-label={labels.buttons.cancelAll}
              >
                <img
                  src={icons.cancelAll}
                  alt="cancel_all_image"
                  className="h-5 w-5"
                />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  if (isMinimized) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="mini-desktop"
          className={cn(
            "fixed bottom-0 right-[10%] z-[1000] min-w-[300px] cursor-pointer rounded-t-[12px] rounded-b-none bg-white px-6 py-4 shadow-[0_0_24px_rgba(0,0,0,0.16)]",
            classNames.popupMinimized,
          )}
          onClick={() => setMinimized(false)}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={transition}
        >
          <div className="flex items-center gap-6">
            <div className="text-lg font-bold leading-8 tracking-[0.54px] text-[#2c2c2c]">
              {visualState.minimizedHeading}
            </div>
            {isUploading && <div className="rfu-dot-flashing" />}
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  if (isMobile) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="mobile-overlay"
          className={cn(
            "fixed inset-0 z-[999] bg-black/40",
            classNames.popupOverlay,
          )}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transition}
        >
          <div className="absolute inset-x-0 bottom-0">
            <motion.div
              ref={popupRef}
              role="dialog"
              aria-modal="true"
              tabIndex={-1}
              className={cn(
                "w-screen bg-white shadow-[0_0_24px_rgba(0,0,0,0.16)]",
                classNames.popupContainer,
              )}
              initial={shouldReduceMotion ? false : { y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { y: 24, opacity: 0 }}
              transition={transition}
            >
              <div className="flex w-full justify-end gap-4 px-6 py-3">
                <button
                  type="button"
                  className={iconButtonBase}
                  onClick={() => setMinimized(true)}
                  aria-label={labels.buttons.minimize}
                  title={labels.buttons.minimize}
                >
                  <img
                    src={icons.minimize}
                    alt="minimize_image"
                    className="h-5 w-5"
                  />
                </button>
                <button
                  type="button"
                  className={iconButtonBase}
                  onClick={() => setShowCancelAllConfirm(true)}
                  aria-label={labels.buttons.cancelAll}
                  title={labels.buttons.cancelAll}
                >
                  <img
                    src={icons.cancelAll}
                    alt="cancel_all_image"
                    className="h-5 w-5"
                  />
                </button>
              </div>

              <div className="mb-4 px-6">
                <div className="mb-2">
                  <div className="text-[18px] font-bold tracking-[0.54px] text-[#2c2c2c]">
                    {labels.uploadingFiles(totalFiles)}
                  </div>
                </div>
                <div className="text-sm text-[#2c2c2c]">
                  {labels.resultsSubtitle}
                </div>
              </div>

              <div
                className={cn(
                  "max-h-[45vh] overflow-auto px-6 pb-3",
                  totalFiles > 4 && "overflow-auto",
                )}
              >
                <AnimatePresence initial={false}>
                  {uploads.map((upload) => (
                    <motion.div
                      key={upload.id}
                      layout={!shouldReduceMotion}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, y: 8, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -8, scale: 0.98 }
                      }
                      transition={transition}
                    >
                      <MobileUploadListItem
                        upload={upload}
                        labels={labels}
                        cancelFile={cancelFile}
                        deleteFile={deleteFile}
                        retryFile={retryFile}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {showCancelAllConfirm && (
                <CancelAllConfirmDialog
                  labels={labels}
                  onCancelUpload={() => {
                    cancelUploads();
                    setShowCancelAllConfirm(false);
                  }}
                  onContinue={() => setShowCancelAllConfirm(false)}
                />
              )}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="desktop-overlay"
        className={cn(
          "fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-4",
          classNames.popupOverlay,
        )}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transition}
      >
        <motion.div
          ref={popupRef}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          className={cn(
            "flex flex-col gap-6 pb-7 min-w-[420px] max-w-[480px] rounded-[12px] bg-white px-6 py-3 shadow-[0_0_24px_rgba(0,0,0,0.16)]",
            classNames.popupContainer,
          )}
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 8, scale: 0.98 }
          }
          transition={transition}
        >
          <div className="flex items-start">
            <div className="mr-4 mt-[0.2rem] shrink-0">
              <img src={icons.artImport} alt="upload" className="h-8 w-8" />
            </div>
            <div className="flex flex-col items-start justify-center gap-2.5">
              <div className="text-lg font-bold tracking-[0.54px] text-[#2c2c2c]">
                {labels.uploadingFiles(totalFiles)}
              </div>
              <div className="text-sm text-[#2c2c2c]">
                {labels.resultsSubtitle}
              </div>
            </div>
          </div>

          <div className={cn(totalFiles > 4 && "h-[232px] overflow-auto")}>
            <AnimatePresence initial={false}>
              {uploads.map((upload) => (
                <motion.div
                  key={upload.id}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 8, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, scale: 0.98 }
                  }
                  transition={transition}
                >
                  <DesktopUploadListItem
                    upload={upload}
                    labels={labels}
                    cancelFile={cancelFile}
                    deleteFile={deleteFile}
                    retryFile={retryFile}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              className={cn(actionButtonBase, classNames.popupActionPrimary)}
              onClick={() => setMinimized(true)}
            >
              {labels.buttons.minimize}
            </button>
            <button
              type="button"
              className={cn(actionButtonBase, classNames.popupActionSecondary)}
              onClick={handleSecondaryAction}
            >
              {visualState.secondaryActionLabel}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
