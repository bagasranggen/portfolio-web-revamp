import { ArrayStringProps, BreakpointsProps, ClassNameProps } from '@/libs/@types';
import { joinArrayString } from '@/libs/utils';

export const BREAKPOINT_HANDLE: Partial<Record<BreakpointsProps, string>> = {
    xxl: '2xl',
} as const;

export type CreateBreakpointClassProps = {
    breakpoint?: BreakpointsProps;
    value: string | number;
} & Required<ClassNameProps>;

export const createBreakpointClass = ({ breakpoint, className, value }: CreateBreakpointClassProps) => {
    let breakpointHandle: string | undefined = undefined;
    if (breakpoint && breakpoint !== 'xs') {
        breakpointHandle = breakpoint;

        if (BREAKPOINT_HANDLE?.[breakpoint]) breakpointHandle = BREAKPOINT_HANDLE[breakpoint];
    }

    let breakpointClass: ArrayStringProps = [];
    if (breakpointHandle) breakpointClass.push(`${breakpointHandle}:`);
    breakpointClass.push(className);
    breakpointClass.push(`-${value}`);

    return joinArrayString(breakpointClass, '');
};
