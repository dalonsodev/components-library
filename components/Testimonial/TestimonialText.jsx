import React from "react"
import Testimonial from "./index"

export default function TestimonialText({ children }) {
   return (
      <div className="testimonial-text-wrapper">
         <img src="Icon.png" className="quote-icon" alt="" />
         {children}
      </div>
   )
}