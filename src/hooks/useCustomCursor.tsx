import { MagnifyingGlassPlusIcon } from '@phosphor-icons/react';
import { useState } from 'react';

import { NewColors } from '../globalStyles/colors';

export const useCustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    setPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handleMouseEnter = () => {
    setIsVisible(true);
  };

  const handleMouseLeave = () => {
    setIsVisible(false);
  };

  const CustomCursor = isVisible ? (
    <MagnifyingGlassPlusIcon
      style={{
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        position: 'fixed',
        left: position.x,
        top: position.y,
        zIndex: 9999,
      }}
      color={NewColors().textPrimary}
      size={22}
    />
  ) : null;

  return {
    cursorHandlers: {
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onMouseMove: handleMouseMove,
    },
    CustomCursor,
  };
};
