import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface ModalProps extends BaseProps {
    /** Open state. */
    open?: boolean;
    /** Called when backdrop or close button is used. */
    onClose?: () => void;
    /** Title. */
    title?: ReactNode;
    /** Actions in `modal-action`. */
    actions?: ReactNode;
    /** Hide backdrop. */
    hideBackdrop?: boolean;
    /** Show close button. */
    showClose?: boolean;
    children?: ReactNode;
}
/** Modal. Controlled. No blur. */
export declare function Modal({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, open, onClose, title, actions, hideBackdrop, showClose, children, }: ModalProps): import("react").JSX.Element;
