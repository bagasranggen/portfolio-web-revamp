export type CleanArrayStringProps = (string | undefined | boolean | null)[];

export const cleanArrayString = (array: CleanArrayStringProps): CleanArrayStringProps => {
    return array.filter((item: CleanArrayStringProps[number]) => Boolean(item) && item !== '');
};
