import { toNumber } from 'lodash';
import { useMemo } from 'react';

import Accordion from '@/components/accordion/accordion';

import { useTourDetail } from '../tourDetail.context';

const MoreInfoSection = () => {
    const { tourDetail } = useTourDetail();
    const { infoOther } = tourDetail || {};

    const contents = [
        {
            title: '1. What to bring',
            content: infoOther?.what_should_i_bring?.join(', '),
        },
        {
            title: '2. Not allowed',
            content: infoOther?.do_not_bring?.join(', '),
        },
        {
            title: '3. Know before you go',
            content: infoOther?.knowledge_needs_to_be_equipped?.join(', '),
        },
        {
            title: '4. Not suitable for',
            content: infoOther?.not_matching?.join(', '),
        },
    ];

    const isShow = useMemo(() => {
        const total =
            toNumber(infoOther?.what_should_i_bring?.length) +
            toNumber(infoOther?.do_not_bring?.length) +
            toNumber(infoOther?.not_matching?.length) +
            toNumber(infoOther?.knowledge_needs_to_be_equipped?.length);

        return total !== 0;
    }, [infoOther]);

    if (!isShow) return null;

    return (
        <div className="max-lg:px-4">
            <div className="mt-[24px]">
                <h5 className="mb-4 text-greyScale-80 text-heading-5-semibold max-lg:mb-3">
                    {' '}
                    More information:
                </h5>
                {contents
                    .filter((item) => item.content)
                    .map((item, index) => {
                        return (
                            <div key={item.title} className="mb-2">
                                <Accordion
                                    defaultOpen={index === 0}
                                    title={<div>{item.title}</div>}
                                    content={<div>{item.content}</div>}
                                />
                            </div>
                        );
                    })}
            </div>
        </div>
    );
};

export default MoreInfoSection;
