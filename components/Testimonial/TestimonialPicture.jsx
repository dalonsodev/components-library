import React from "react"

export default function TestimonialPicture({ src = "./Image.png" }) {
   return (
      <img className="picture" src={src} alt="" />
   )
}