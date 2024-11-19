import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { useMemo } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import Image from '@/components/base/Image';
import { IIncluded } from '@/features/home/interfaces';

import { useTourDetail } from '../tourDetail.context';

function IncludeSection() {
    const { tourDetail } = useTourDetail();
    const { included = [] } = tourDetail || {};

    const [includeList, excludeList] = useMemo(() => {
        const includeList: IIncluded[] = [];
        const excludeList: IIncluded[] = [];
        included.forEach((item) => {
            switch (item.type) {
                case 'exclusionUtility': {
                    excludeList.push(item);
                    break;
                }
                case 'utilitiesIncluded': {
                    includeList.push(item);
                }
                default: {
                }
            }
        });

        return [includeList, excludeList];
    }, [included]);

    return (
        <div className="mt-[32px] flex gap-6 max-lg:flex-col">
            {(includeList.length && (
                <div className="w-full flex-grow overflow-hidden rounded-b-[12px]">
                    <h5 className="mb-4 text-greyScale-80 text-heading-5-semibold max-lg:mb-3 ">
                        Included:
                    </h5>
                    <div className="h-full rounded-[12px] bg-backgroundElevation-10 p-3">
                        {includeList.map((item, index) => {
                            return (
                                <IncludeItem
                                    className={index === 0 ? '' : 'mt-3'}
                                    label={item.item}
                                    key={index}
                                    iconSrc={Assets.checkSuccessIcon}
                                />
                            );
                        })}
                    </div>
                </div>
            )) ||
                null}
            {(excludeList.length && (
                <div className="w-full flex-grow overflow-hidden rounded-b-[12px]">
                    <h5 className="mb-4 text-greyScale-80 text-heading-5-semibold max-lg:mb-3">
                        Excluded:
                    </h5>
                    <div className="h-full rounded-[12px] bg-backgroundElevation-10 p-3">
                        {excludeList.map((item, index) => {
                            return (
                                <IncludeItem
                                    className={index === 0 ? '' : 'mt-3'}
                                    label={item.item}
                                    key={index}
                                    iconSrc={Assets.excludeIcon}
                                />
                            );
                        })}
                    </div>
                </div>
            )) ||
                null}
        </div>
    );
}

const IncludeItem = (props: {
    label: string;
    className?: string;
    iconSrc: string | StaticImport;
}) => {
    return (
        <div
            className={classNames(
                'flex items-start gap-[6px] text-greyScale-40 text-body1-regular',
                props.className
            )}
        >
            <Image src={props.iconSrc} alt="" width={16} height={16} />
            <span>{props.label}</span>
        </div>
    );
};
export default IncludeSection;
