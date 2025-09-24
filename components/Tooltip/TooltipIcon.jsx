import React from "react"
import { TooltipContext } from "./Tooltip"

export default function TooltipIcon() {
   const { variant, color } = React.useContext(TooltipContext)
   return (
      <img src={`./icons/Inbox-${variant}-${color}.png`} alt="Inbox icon." />
   )
}