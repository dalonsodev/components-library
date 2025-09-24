import React from "react"
import BannerIcon from "./BannerIcon"

export default function Banner({ children, title, status }) {
   return (
      <div className={`banner banner-${status}`}>
         <div className="banner-title-wrapper">
            <BannerIcon status={status} />
            <span className={`banner-title banner-title-${status}`}>{title}</span>
         </div>
         {children ? <p className="banner-text">{children}</p> : null}
      </div>
   )
}