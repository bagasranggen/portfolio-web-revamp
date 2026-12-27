import React from 'react';

import { joinArrayString } from '@/libs/utils';

import Base, { BaseProps } from '@/components/common/List/Base';

export type InlineProps = BaseProps;

const Inline = ({ className, items, ...props }: InlineProps): React.ReactElement => {
    const listCLass = joinArrayString(['list--inline', className]);

    return (
        <Base
            {...props}
            className={listCLass}
            items={items?.map((item) => {
                return {
                    ...item,
                };
            })}
        />
    );
};

export default Inline;
