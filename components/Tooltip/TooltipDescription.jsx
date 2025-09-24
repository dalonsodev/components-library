import React from "react"
import { TooltipContext } from "./Tooltip"

export default function TooltipDescription({ children }) {
   const { variant, color } = React.useContext(TooltipContext)
   
   return (
      <p className={`tooltip-description ${variant} ${color}`}>
         {children}
      </p>
   )
}