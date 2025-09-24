import React from "react"
import ToastContainer from "./ToastContainer"
import ToastTitle from "./ToastTitle"
import ToastSubtitle from "./ToastSubtitle"

const ToastContext = React.createContext()
export { ToastContext }

export default function ToastProvider({ children }) {
   const [toasts, setToasts] = React.useState([])
   
   const showToast = ({ type, title, subtitle, duration = 3000 }) => {
      const id = Date.now()
      setToasts(prev => [...prev, { id, type, title, subtitle, duration }])
   }
   
   return (
      <ToastContext.Provider value={{ showToast }}>
         {children}
         {toasts.map(toast => (
            <ToastContainer
               key={toast.id}
               isOpen={true}
               type={toast.type}
               duration={toast.duration}
               onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
            >
               <ToastTitle>{toast.title}</ToastTitle>
               <ToastSubtitle>{toast.subtitle}</ToastSubtitle>
            </ToastContainer>
         ))}
      </ToastContext.Provider>
   )
}