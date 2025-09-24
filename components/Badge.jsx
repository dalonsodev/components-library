import React from "react"
import clsx from "clsx"

export default function Badge({ children, variant, color }) {
   const variantClass = `badge ${variant}` || "badge"
   const colorClass = color || "gray"
   const allClasses = clsx(variantClass, colorClass)
   
   return (
      <div className={allClasses}>
         {children}
      </div>
   )
}