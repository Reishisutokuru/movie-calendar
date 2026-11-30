import React, { useEffect } from 'react'
import { usePopup } from './popupContext'
import './App.css'

const Popup = () => {
   const { value, clearPopup } = usePopup()
   
   useEffect(() => {
      const timer = setTimeout(() => {
        clearPopup()
      }, 5000)
      return () => clearTimeout(timer)
   }, [value])
  
    return value ?
	<div className="popup">
            <h2>{value}</h2>
        </div>
 : null
}
  
export default Popup
