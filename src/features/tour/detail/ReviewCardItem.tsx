import { useMemo } from 'react';

import Rating from '@/common/components/Rating';
import Image from '@/components/base/Image';
import dayjs from '@/plugins/dayjs';

import { IReview } from '../interface';

interface IProps {
    data?: IReview;
    logo: string;
}
function ReviewCardItem(props: IProps) {
    const { data, logo } = props || {};
    const { text, username, avatarUrl = '', title, createdDate = '' } = data || {};

    const dateDifferent = useMemo(() => {
        return dayjs(createdDate).shortDateWithYear();
    }, []);

    return (
        <div className="select-none rounded-[8px] bg-backgroundElevation-10 p-4">
            <div className="mb-1 flex items-center gap-2">
                <div className="relative">
                    <Image
                        src={avatarUrl}
                        alt=""
                        width={40}
                        height={40}
                        className="min-h-[40px] min-w-[40px] rounded-full"
                        unoptimized
                    />
                    <div className="absolute bottom-0 right-0 translate-x-[5px] translate-y-[5px] rounded-full bg-white p-[2px]">
                        <Image
                            src={logo}
                            alt=""
                            width={16}
                            height={16}
                            className="min-h-[16px] min-w-[16px] rounded-full "
                        />
                    </div>
                </div>
                <div className="overflow-hidden">
                    <div className="line-clamp-3 whitespace-normal break-words text-gray-700 text-tag1-semibold">
                        {username}
                    </div>
                    <div className="mt-1 text-greyScale-30 text-sub2-regular">{dateDifferent}</div>
                </div>
            </div>

            <Rating rating={data?.rating} />

            <div className="line-clamp-3 text-tag1-semibold">{title}</div>
            <div className="mt-1 line-clamp-[8] !text-clip text-greyScale-70 text-sub2-regular">
                {text}
            </div>
        </div>
    );
}

export default ReviewCardItem;
