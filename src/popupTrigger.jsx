import React from 'react'
import { usePopup } from './popupContext'

const PopupTrigger = ({ children, ...props }) => {
    const { triggerPopup } = usePopup()
    const handleClick = (e) => {
    const item = e.target.closest('[id]')
    if (!item) return
    triggerPopup(item.id)
}
  return (
    <span style={{ display: 'contents' }} onClick={handleClick}>
	{children}
    </span>
  )
}

export default PopupTrigger
