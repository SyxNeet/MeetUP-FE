import { compact } from 'lodash';

import { classNames } from '@/common/helpers';
import Card from '@/components/card/card';

import { useTourDetail } from '../../tourDetail.context';

function PickUpSection() {
    const { tourDetail } = useTourDetail();
    const { overview } = tourDetail || {};
    const { pick_up = [] } = overview || {};
    return (
        <Card>
            <div>
                <div className="text-greyScale-80 text-sub2-semibold">Pick-up:</div>
                <div className="mt-2 flex flex-wrap gap-[6px]">
                    {compact(pick_up).map((item) => {
                        return (
                            <div
                                key={item}
                                className={classNames(
                                    'px-[6px] py-1 text-greyScale-40 text-body1-regular',
                                    'rounded-[8px] bg-backgroundElevation-30'
                                )}
                            >
                                {item}
                            </div>
                        );
                    })}
                </div>
            </div>
        </Card>
    );
}

export default PickUpSection;
