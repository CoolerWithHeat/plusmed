import type { SVGProps } from "react";

interface SidebarMessage extends SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
}

const SidebarMessage = ({ width = 20, height = 20, ...props }: SidebarMessage) => {
  return (
    <div>
      <svg width={width} height={height} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M6.66675 8.33333H13.3334M6.66675 11.6667H10.0001M9.16675 2.5H10.8334C14.9756 2.5 18.3334 5.85786 18.3334 10C18.3334 14.1421 14.9756 17.5 10.8334 17.5H5.00008C3.15913 17.5 1.66675 16.0076 1.66675 14.1667V10C1.66675 5.85786 5.02461 2.5 9.16675 2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </div>
  )
}

export default SidebarMessage;
