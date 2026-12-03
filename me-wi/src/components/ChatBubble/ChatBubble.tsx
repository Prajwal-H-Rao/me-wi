import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps, ColorToken } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface ChatBubbleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Side. */
  side?: 'start' | 'end';
  /** Author. */
  author?: ReactNode;
  /** Avatar. */
  avatar?: ReactNode;
  /** Time. */
  time?: ReactNode;
  children?: ReactNode;
  /** Bubble color. */
  color?: ColorToken;
}

/** Chat bubble. */
export function ChatBubble({
  side = 'start',
  author,
  avatar,
  time,
  size,
  color,
  theme,
  shadow,
  className,
  style,
  id,
  children,
  ...rest
}: ChatBubbleProps) {
  void size;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} data-theme={theme} className={cn('chat', `chat-${side}`, className)} style={style as CSSProperties} {...rest}>
        {avatar ? <div className="chat-image">{avatar}</div> : null}
        {author ? <div className="chat-header">{author}</div> : null}
        <div className={cn('chat-bubble', color && `chat-bubble-${color}`)}>{children}</div>
        {time ? <div className="chat-footer">{time}</div> : null}
      </div>
    </MaybeShadow>
  );
}
