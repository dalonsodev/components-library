import React from "react"
import Toast from "./Toast"

export default function ToastContainer({ children, isOpen, type, duration = 3000, onClose }) {
   const [toastShown, setToastShown] = React.useState(isOpen)
   const [isVisible, setIsVisible] = React.useState(false)
   
   React.useEffect(() => {
      setToastShown(isOpen)
   }, [isOpen])
   
   React.useEffect(() => {
      if (toastShown) {
         setIsVisible(true)

         const exitTimer = setTimeout(() => {
            setIsVisible(false)
            
            const unmountTimer = setTimeout(() => {
               setToastShown(false);
               if (onClose) onClose()
            }, 300);
            
            return () => clearTimeout(unmountTimer)
         }, duration)
         
         return () => clearTimeout(exitTimer)
      }
   }, [toastShown, duration, onClose])
   
   return toastShown ? (
      <Toast type={type} isVisible={isVisible} onClose={onClose}>
         {children}
      </Toast>
   ) : null
}