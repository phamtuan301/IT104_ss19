import React from 'react'
import { useTheme } from './ThemeContext'
export default function Content() {
    const {theme} = useTheme();
  return (
    <div>
      <p>Day la phan noi dung chinh</p>
      <p>Theme hien tai: {theme}</p>
    </div>
  )
}
