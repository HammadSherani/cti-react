/* eslint-disable react/prop-types */
import Tooltip from "@/components/ui/Tooltip";
import { Icon } from "@iconify/react";
const Warning = ({children,text=""}) => {
  return (
    <div className="relative">
        <Tooltip content={text} placement="top" arrow animation="shift-away" theme="primary">
        <div className="absolute bottom-8 left-1 ">
            <Icon icon="noto:warning" />
            
        </div>
        </Tooltip>
        {children}
    </div>
  )
}

export default Warning