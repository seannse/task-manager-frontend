import { ReactNode, useEffect } from "react";
import styles from "./ModalWrapper.module.css";

interface ModalWrapperProps {
  children: ReactNode;
  onClose: () => void;
  isModalOpen: boolean;
}

export default function ModalWrapper({ children, onClose, isModalOpen }: ModalWrapperProps) {
  useEffect(() => {
    function handleEscapeClick(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    if (isModalOpen) window.addEventListener("keydown", handleEscapeClick);

    return () => {
      window.removeEventListener("keydown", handleEscapeClick);
    };
  }, [isModalOpen, onClose]);
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
