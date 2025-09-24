import React from "react"

export default function ToastTitle({ children, type }) {
   return (
      <span className={`toast-title toast-title-${type}`}>
         {children}
      </span>
   )
}