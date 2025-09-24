import React from "react"
import { TooltipContext } from "./Tooltip"

export default function TooltipCloseIcon() {
   let { toggleShow, variant, color } = React.useContext(TooltipContext)
   const effectiveColor = variant === "bold" && color !== "mono" ? "not-mono" : color
   
   return (
      <button className="close-btn" onClick={toggleShow}>
         <img 
            className="tooltip-close" 
            src={`./icons/Close-${variant}-${effectiveColor}.png`}
         />
      </button>
   )
}