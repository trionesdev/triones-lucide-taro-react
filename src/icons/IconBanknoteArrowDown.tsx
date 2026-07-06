import {Icon, IconClsPrefix, IconProps} from "../Icon";
    import React, {FC} from "react";
    import classNames from "classnames";
    
    export const IconBanknoteArrowDown: FC<IconProps> = ({className, style,...rest}) => {
      return <Icon {...rest} className={classNames([`icon-icon-banknote-arrow-down`,className])} style={style}/>
    }
  