import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

export const MAIN_COPY_HOOK_DURATION = 5000;

export function useClipboard() {
  const [isCopied, setIsCopied] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (isCopied) {
      setTimeout(() => {
        setIsCopied(false);
      }, MAIN_COPY_HOOK_DURATION);
    }
  }, [isCopied]);

  const copyToClipboard = useCallback(
    async (text: string, message = "clipboard.textCopied") => {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          setIsCopied(true);
          toast.success(t(message));
        } catch (err) {
          console.error("Clipboard write error:", err);
          toast.error(t("clipboard.copyFailed"));
          setIsCopied(false);
        }
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          const successful: boolean = document.execCommand("copy");
          if (successful) {
            setIsCopied(true);
          } else {
            throw new Error("execCommand failed");
          }
        } catch (err) {
          console.error("Fallback copy error:", err);
          toast.error(t("clipboard.copyFailed"));
          setIsCopied(false);
        } finally {
          document.body.removeChild(textArea);
        }
      }
    },
    [t]
  );

  return { isCopied, copyToClipboard };
}
