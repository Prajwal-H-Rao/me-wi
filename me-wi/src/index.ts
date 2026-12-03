// me-wi component library. Reusable. Customizable. Readable.
// No banned styles: no banned fonts, no indigo/violet, no gradients,
// no glassmorphism, no hover scaling, no scroll reveals, no icon tiles.

export type { BaseProps, ContainerProps, Size, ColorToken, ThemeName, Variant } from './types';

// Core helpers
export { cn } from './lib/cn';
export { resolveSize, sizeClass } from './lib/size';
export { resolveColor } from './lib/color';
export { resolveStyles } from './lib/styles';

// Shadow DOM
export { ShadowRoot } from './shadow/ShadowRoot';
export { MaybeShadow } from './shadow/MaybeShadow';

// Actions
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';
export { ButtonGroup } from './components/ButtonGroup';
export type { ButtonGroupProps } from './components/ButtonGroup';
export { Join } from './components/Join';
export type { JoinProps } from './components/Join';
export { Dropdown } from './components/Dropdown';
export type { DropdownProps } from './components/Dropdown';
export { Swap } from './components/Swap';
export type { SwapProps } from './components/Swap';
export { ThemeController } from './components/ThemeController';
export type { ThemeControllerProps } from './components/ThemeController';
export { Link } from './components/Link';
export type { LinkProps } from './components/Link';

// Data display
export { Badge } from './components/Badge';
export type { BadgeProps } from './components/Badge';
export { Tag } from './components/Tag';
export type { TagProps } from './components/Tag';
export { Card } from './components/Card';
export type { CardProps } from './components/Card';
export { Avatar } from './components/Avatar';
export type { AvatarProps } from './components/Avatar';
export { AvatarGroup } from './components/AvatarGroup';
export type { AvatarGroupProps } from './components/AvatarGroup';
export { Stat } from './components/Stat';
export type { StatProps } from './components/Stat';
export { Table } from './components/Table';
export type { TableProps, TableColumn } from './components/Table';
export { List } from './components/List';
export type { ListProps } from './components/List';
export { Kbd } from './components/Kbd';
export type { KbdProps } from './components/Kbd';
export { Progress } from './components/Progress';
export type { ProgressProps } from './components/Progress';
export { RadialProgress } from './components/RadialProgress';
export type { RadialProgressProps } from './components/RadialProgress';
export { Loading } from './components/Loading';
export type { LoadingProps } from './components/Loading';
export { Spinner } from './components/Spinner';
export type { SpinnerProps } from './components/Spinner';
export { Skeleton } from './components/Skeleton';
export type { SkeletonProps } from './components/Skeleton';
export { Indicator } from './components/Indicator';
export type { IndicatorProps } from './components/Indicator';
export { Tooltip } from './components/Tooltip';
export type { TooltipProps } from './components/Tooltip';
export { Carousel, CarouselItem } from './components/Carousel';
export type { CarouselProps, CarouselItemProps } from './components/Carousel';
export { ChatBubble } from './components/ChatBubble';
export type { ChatBubbleProps } from './components/ChatBubble';

// Navigation
export { Navbar } from './components/Navbar';
export type { NavbarProps } from './components/Navbar';
export { Menu, MenuItem } from './components/Menu';
export type { MenuProps, MenuItemProps } from './components/Menu';
export { Tabs } from './components/Tabs';
export type { TabsProps, TabItem, TabsVariant } from './components/Tabs';
export { BottomNav } from './components/BottomNav';
export type { BottomNavProps, BottomNavItem } from './components/BottomNav';
export { Breadcrumbs } from './components/Breadcrumbs';
export type { BreadcrumbsProps, BreadcrumbItem } from './components/Breadcrumbs';
export { Pagination } from './components/Pagination';
export type { PaginationProps } from './components/Pagination';
export { Steps } from './components/Steps';
export type { StepsProps, StepItem } from './components/Steps';
export { Footer } from './components/Footer';
export type { FooterProps } from './components/Footer';

// Layout
export { Hero } from './components/Hero';
export type { HeroProps } from './components/Hero';
export { Divider } from './components/Divider';
export type { DividerProps } from './components/Divider';
export { Drawer } from './components/Drawer';
export type { DrawerProps } from './components/Drawer';
export { Modal } from './components/Modal';
export type { ModalProps } from './components/Modal';
export { Toast } from './components/Toast';
export type { ToastProps } from './components/Toast';
export { Alert } from './components/Alert';
export type { AlertProps } from './components/Alert';
export { Accordion } from './components/Accordion';
export type { AccordionProps, AccordionItem } from './components/Accordion';
export { Collapse } from './components/Collapse';
export type { CollapseProps } from './components/Collapse';

// Data input
export { Input } from './components/Input';
export type { InputProps } from './components/Input';
export { Textarea } from './components/Textarea';
export type { TextareaProps } from './components/Textarea';
export { Select } from './components/Select';
export type { SelectProps, SelectOption } from './components/Select';
export { Checkbox } from './components/Checkbox';
export type { CheckboxProps } from './components/Checkbox';
export { Radio } from './components/Radio';
export type { RadioProps } from './components/Radio';
export { Toggle } from './components/Toggle';
export type { ToggleProps } from './components/Toggle';
export { Range } from './components/Range';
export type { RangeProps } from './components/Range';
export { Rating } from './components/Rating';
export type { RatingProps } from './components/Rating';
export { Field } from './components/Field';
export type { FieldProps } from './components/Field';
export { Label } from './components/Label';
export type { LabelProps } from './components/Label';
export { Fieldset } from './components/Fieldset';
export type { FieldsetProps } from './components/Fieldset';
export { FileInput } from './components/FileInput';
export type { FileInputProps } from './components/FileInput';
export { ColorInput } from './components/ColorInput';
export type { ColorInputProps } from './components/ColorInput';
