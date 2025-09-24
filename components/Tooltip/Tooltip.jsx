import React from "react"
import clsx from "clsx"
import useToggle from "../../hooks/useToggle"

const TooltipContext = React.createContext()
export { TooltipContext }

export default function Tooltip({ children, variant, color }) {
    
   const classNames = clsx("tooltip", variant, color)
   
   const [show, toggleShow] = useToggle({ initialValue: false })
   
   return (
      <TooltipContext.Provider value={{ variant, color, show, toggleShow }}>
         {show && <div className={classNames}>
            {children}
            <Tooltip.CloseIcon/>
         </div>}
         <Tooltip.Button />
      </TooltipContext.Provider>
   )
}