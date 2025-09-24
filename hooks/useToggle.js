import React from "react"

export default function useToggle({ initialValue = false }) {
   const [show, setShow] = React.useState(initialValue)
   
   function toggle() {
      setShow(prevShow => !prevShow)
   }
   
   return [show, toggle]
}