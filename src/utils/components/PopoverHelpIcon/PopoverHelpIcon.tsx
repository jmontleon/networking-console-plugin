import React, { FC } from 'react';

import { Popover, PopoverPosition, PopoverProps } from '@patternfly/react-core';
import { HelpIcon } from '@patternfly/react-icons';

const PopoverHelpIcon: FC<PopoverProps> = ({ position = PopoverPosition.right, ...rest }) => {
  return (
    <Popover aria-label="Help" position={position} appendTo="inline" {...rest}>
      <HelpIcon />
    </Popover>
  );
};

export default PopoverHelpIcon;
