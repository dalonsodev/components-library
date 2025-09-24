import React from "react"
import ToastTextWrapper from "./ToastTextWrapper"
import { createPortal } from "react-dom"

export default function Toast({ children, type, isVisible, onClose }) {
   const validTypes = ["success", "warning", "error", "info"]
   const safeType = validTypes.includes(type) ? type : "info"
   
   const toastContent = (
      <div 
         className={`toast toast-${safeType} ${isVisible ? "toast--visible" : ""}`}
         role="alert"
      >
         <img 
            className="toast-icon" 
            src={`./icons/Icon-${safeType}.png`} 
            alt={`${safeType} icon.`} 
         />
         <ToastTextWrapper type={safeType}>
            {children}
         </ToastTextWrapper>
         {onClose && (
            <button
               className={`toast-close toast-close-${safeType}`}
               onClick={onClose}
               aria-label="Close toast"
            >×</button>
         )}
      </div>
   )
   return createPortal(toastContent, document.getElementById("toast-portal"))
}