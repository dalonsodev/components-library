import React from "react"
import CardIcon from "./CardIcon"

export default function Card({ children, iconBoxColor = "#3F75FE", title, text }) {
   return (
      <div className="card">
         {React.Children.map(children, (child) => {
            if (child && child.type === CardIcon) {
               return React.cloneElement(child, { iconBoxColor })
            }
         })}
         <h2>{title}</h2>
         <p>{text}</p>
      </div>
   )
}