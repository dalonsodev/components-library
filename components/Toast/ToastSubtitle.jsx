import React from "react"

export default function ToastSubtitle({ children, type }) {
   return (
      <p className={`toast-subtitle toast-subtitle-${type}`}>
         {children}
      </p>
   )
}