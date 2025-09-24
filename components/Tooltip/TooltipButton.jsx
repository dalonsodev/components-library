import React from "react"
import { TooltipContext } from "./Tooltip"

export default function TooltipButton() {
   const { show, toggleShow } = React.useContext(TooltipContext)
   return (
      <button 
         onClick={toggleShow} 
         className="show-hide-tooltip"
      >{!show ? "Open" : "Close"} tooltip</button>
   )
}