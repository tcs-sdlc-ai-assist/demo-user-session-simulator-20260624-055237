import React, { useState, useRef, useEffect, ReactNode } from 'react';

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  placement?: 'top' | 'right' | 'bottom' | 'left';
  delay?: number;
}

/**
 * Tooltip
 * Reusable tooltip component for UI hints and explanations.
 */
const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = 'top',
  delay = 150,
}) => {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const timeoutRef = useRef<number | null>(null);
  const triggerRef = useRef<HTMLSpanElement | null>(null);

  // Show tooltip with delay
  const showTooltip = () => {
    timeoutRef.current = window.setTimeout(() => {
      setVisible(true);
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        let top = rect.top + window.scrollY;
        let left = rect.left + window.scrollX;
        switch (placement) {
          case 'top':
            top -= 40;
            left += rect.width / 2;
            break;
          case 'bottom':
            top += rect.height + 8;
            left += rect.width / 2;
            break;
          case 'right':
            top += rect.height / 2;
            left += rect.width + 12;
            break;
          case 'left':
            top += rect.height / 2;
            left -= 180;
            break;
          default:
            break;
        }
        setCoords({ top, left });
      }
    }, delay);
  };

  // Hide tooltip and clear delay
  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setVisible(false);
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Keyboard accessibility: show on focus, hide on blur/esc
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      hideTooltip();
      if (triggerRef.current) triggerRef.current.blur();
    }
  };

  return (
    <>
      <span
        ref={triggerRef}
        tabIndex={0}
        style={{ display: 'inline-block', outline: 'none' }}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        onKeyDown={handleKeyDown}
        aria-describedby="tooltip"
        data-testid="tooltip-trigger"
      >
        {children}
      </span>
      {visible && (
        <div
          id="tooltip"
          role="tooltip"
          style={{
            position: 'absolute',
            top: coords.top,
            left: coords.left,
            zIndex: 9999,
            background: '#222',
            color: '#fff',
            padding: '8px 14px',
            borderRadius: 6,
            fontSize: 13,
            boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
            maxWidth: 260,
            pointerEvents: 'none',
            transform: 'translate(-50%, -100%)',
            whiteSpace: 'normal',
          }}
          data-testid="tooltip-content"
        >
          {content}
        </div>
      )}
    </>
  );
};

export default Tooltip;