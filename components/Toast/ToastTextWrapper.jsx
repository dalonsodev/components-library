import React from "react"

export default function ToastTextWrapper({ children, type }) {
   const enhancedChildren = React.Children.map(children, (child) => (
      React.cloneElement(child, {type})
   ))
   
   return (
      <div className="toast-text-wrapper">
         {enhancedChildren}
      </div>
   )
}