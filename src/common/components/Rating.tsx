import { toNumber } from 'lodash';
import { useMemo } from 'react';

import { Assets } from '@/assets';
import { Icon } from '@/components/base/icon/icon';

import { splitNumber } from '../helpers';

interface IProps {
    rating?: number;
    size?: number;
}
function Rating(props: IProps) {
    const rating = useMemo(() => {
        const number = toNumber(props?.rating);
        return splitNumber(number);
    }, [props.rating]);
    if (rating.integer === 0) return null;

    return (
        <div>
            {Array.from({ length: rating.integer }).map((_, index) => {
                return (
                    <Icon
                        url={Assets.starIcon.src}
                        className="text-yellow-400"
                        size={props.size}
                        key={index}
                    />
                );
            })}
        </div>
    );
}

export default Rating;
