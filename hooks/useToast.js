import React from "react"
import { ToastContext } from "../components/Toast/ToastProvider"

export default function useToast() {
   const context = React.useContext(ToastContext)
   
   if (!context) {
      throw new Error("useToast must be used inside <Toast.Provider>")
   }
   
   return context
}