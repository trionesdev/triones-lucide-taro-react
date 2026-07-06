import {Icon, IconClsPrefix, IconProps} from "../Icon";
    import React, {FC} from "react";
    import classNames from "classnames";
    
    export const IconMountain: FC<IconProps> = ({className, style,...rest}) => {
      return <Icon {...rest} className={classNames([`icon-icon-mountain`,className])} style={style}/>
    }
  