import { toNumber } from 'lodash';
import { useTranslation } from 'next-i18next';
import React, { useMemo, useState } from 'react';

import Button from '@/components/base/Button/Button';
import Loading from '@/components/loading/Loading';

import { useHomePage } from '../context/HomePageContext';
import { generateTourQueryParams, updateTourParamsUrl } from '../helper';

function SeeMoreButton() {
    const { action, totalTour, tourList } = useHomePage();

    const { t } = useTranslation('home');
    const [isLoading, setLoading] = useState(false);

    const isShowMore = useMemo(() => {
        return totalTour ? totalTour > tourList.length : false;
    }, [tourList]);

    const handleViewMore = async () => {
        if (!isShowMore) return;

        const params = generateTourQueryParams();
        const page = (toNumber(params.page) || 1) + 1;
        const { data, isUpdated } = updateTourParamsUrl({
            page: page,
        });

        if (isUpdated) {
            setLoading(true);
            const newTours = await action.getTours(data);
            action.setTourList((tours) => [...tours, ...newTours]);
            setLoading(false);
        }
    };

    return (
        <>
            {isShowMore ? (
                <div className="relative mt-[24px] min-h-[50px]">
                    {isLoading ? (
                        <Loading className="mb-2" isLoading={isLoading} />
                    ) : (
                        <Button
                            presetType="primary"
                            className="mx-auto rounded-[54px] max-md:mt-3 "
                            onClick={handleViewMore}
                        >
                            <span>{t('button.seeMore')}</span>
                        </Button>
                    )}
                </div>
            ) : (
                <></>
            )}
        </>
    );
}

export default SeeMoreButton;
