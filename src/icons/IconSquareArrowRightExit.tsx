import {Icon, IconClsPrefix, IconProps} from "../Icon";
    import React, {FC} from "react";
    import classNames from "classnames";
    
    export const IconSquareArrowRightExit: FC<IconProps> = ({className, style,...rest}) => {
      return <Icon {...rest} className={classNames([`icon-icon-square-arrow-right-exit`,className])} style={style}/>
    }
  