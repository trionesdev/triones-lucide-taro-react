import {Icon, IconClsPrefix, IconProps} from "../Icon";
    import React, {FC} from "react";
    import classNames from "classnames";
    
    export const IconPocketKnife: FC<IconProps> = ({className, style,...rest}) => {
      return <Icon {...rest} className={classNames([`icon-icon-pocket-knife`,className])} style={style}/>
    }
  