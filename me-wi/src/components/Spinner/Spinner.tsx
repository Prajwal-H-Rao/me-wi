import type { BaseProps } from '../../types';
import { Loading } from '../Loading';

export type SpinnerProps = BaseProps;

/** Spinner. Alias for Loading kind=spinner. */
export function Spinner(props: SpinnerProps) {
  return <Loading kind="spinner" {...props} />;
}
