import { useTranslation } from 'next-i18next';
import React from 'react';

import { classNames } from '@/common/helpers';
import Button from '@/components/base/Button/Button';

import PlanCard from './PlanCard';
const tourImage = '/assets/images/tour-card.png';

const plans = [
    {
        image: tourImage,
        title: 'Ha Giang Loop Tour - HaGiang Motorventures Ha Giang Loop Tour - HaGiang Motorventures',
        description: 'This is a description of tour 1.',
        tags: ['Tag1', 'Tag2', 'Tag3'],
        price: '$354.67 - $354.67',
    },
    {
        image: tourImage,
        title: 'Ha Giang Loop Tour - HaGiang Motorventures Ha Giang Loop Tour - HaGiang Motorventures',
        description: 'This is a description of tour 2.',
        tags: ['Tag1', 'Tag2', 'Tag3'],
        price: '$354.67 - $354.67',
    },
    {
        image: tourImage,
        title: 'Ha Giang Loop Tour - HaGiang Motorventures Ha Giang Loop Tour - HaGiang Motorventures',
        description: 'This is a description of tour 3.',
        tags: ['Tag1', 'Tag2', 'Tag3'],
        price: '$354.67 - $354.67',
    },
    {
        image: tourImage,
        title: 'Ha Giang Loop Tour - HaGiang Motorventures Ha Giang Loop Tour - HaGiang Motorventures',
        description: 'This is a description of tour 4.',
        tags: ['Tag1', 'Tag2', 'Tag3'],
        price: '$354.67 - $354.67',
    },
    {
        image: tourImage,
        title: 'Ha Giang Loop Tour - HaGiang Motorventures Ha Giang Loop Tour - HaGiang Motorventures',
        description: 'This is a description of tour 1.',
        tags: ['Tag1', 'Tag2', 'Tag3'],
        price: '$354.67 - $354.67',
    },
    {
        image: tourImage,
        title: 'Ha Giang Loop Tour - HaGiang Motorventures Ha Giang Loop Tour - HaGiang Motorventures',
        description: 'This is a description of tour 2.',
        tags: ['Tag1', 'Tag2', 'Tag3'],
        price: '$354.67 - $354.67',
    },
    {
        image: tourImage,
        title: 'Ha Giang Loop Tour - HaGiang Motorventures Ha Giang Loop Tour - HaGiang Motorventures',
        description: 'This is a description of tour 3.',
        tags: ['Tag1', 'Tag2', 'Tag3'],
        price: '$354.67 - $354.67',
    },
    {
        image: tourImage,
        title: 'Ha Giang Loop Tour - HaGiang Motorventures Ha Giang Loop Tour - HaGiang Motorventures',
        description: 'This is a description of tour 4.',
        tags: ['Tag1', 'Tag2', 'Tag3'],
        price: '$354.67 - $354.67',
    },
];

interface PlanCardListProps {}

const PlanCardList: React.FC<PlanCardListProps> = () => {
    const { t } = useTranslation('home');

    return (
        <div className="">
            <div
                className={classNames(
                    'grid justify-center gap-[24px] sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
                    'max-md:flex max-md:flex-col max-md:gap-[16px]',
                    'w-full'
                )}
            >
                {plans.map((tour, index) => (
                    <div key={index} className="">
                        <PlanCard data={tour} />
                    </div>
                ))}
            </div>
            <Button presetType="primary" className="mx-auto mt-[24px] rounded-[54px] max-md:mt-3">
                <span>{t('button.seeMore')}</span>
            </Button>
        </div>
    );
};

export default PlanCardList;
