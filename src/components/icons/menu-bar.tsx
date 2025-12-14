import type { SVGProps } from "react"

interface MenuBarProps extends SVGProps<SVGSVGElement> {
  width?: number
  height?: number
}

const MenuBar = ({ width = 24, height = 24, ...props }: MenuBarProps) => {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M4 12H20M4 18H20M4 6H20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  )
}

export default MenuBar
