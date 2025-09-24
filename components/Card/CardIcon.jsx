import React from "react"
import { HiOutlineCloudUpload } from "react-icons/hi"

export default function CardIcon({ iconBoxColor }) {
   return (
      <div className="icon-box" style={{backgroundColor: iconBoxColor}}>
         <HiOutlineCloudUpload />
      </div>
   )
}