import React from "react"
import { HiCheckCircle } from "react-icons/hi"
import { HiExclamation } from "react-icons/hi"
import { HiXCircle } from "react-icons/hi"
import { HiInformationCircle } from "react-icons/hi"


export default function BannerIcon({ status }) {
   const statusToIcon = {
      success: <HiCheckCircle fill="#34D399" />,
      warning: <HiExclamation fill="#FBBF24" />,
      error: <HiXCircle fill="#F87171" />,
      neutral: <HiInformationCircle fill="#60A5FA" />
   }
   
   const currentSvg = statusToIcon[status]

   return currentSvg
}