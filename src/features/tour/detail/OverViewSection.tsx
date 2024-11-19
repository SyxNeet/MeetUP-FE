import { compact } from 'lodash';
import { ReactNode, useMemo, useRef } from 'react';

import { Assets } from '@/assets';
import { classNames, getYoutubeId } from '@/common/helpers';
import { Icon } from '@/components/base/icon/icon';
import VideoSlider, { VideoSliderRef } from '@/components/video/VideoSlider';
import VideoThumbnail from '@/components/video/VideoThumbnail';
import { ISubtitle } from '@/features/home/interfaces';

import { useTourDetail } from '../tourDetail.context';

interface ITag extends ISubtitle {
    icon: ReactNode;
}

const TagWithIcon = (props: ITag) => {
    const { icon, title, color } = props;
    return (
        <div
            className="flex gap-1 rounded-[16px] px-[10px] py-[6px] text-white flex-center"
            style={{ backgroundColor: color }}
        >
            {icon}
            <div className="text-tag1-semibold">{title}</div>
        </div>
    );
};

const OverViewSection = () => {
    const { tourDetail } = useTourDetail();
    const {
        name = '',
        highlight = [],
        subtitle = [],
        video_url = '',
        overview,
        shortVideo = [],
        description,
    } = tourDetail || {};

    const videoSliderRef = useRef<VideoSliderRef>(null);

    const [tags, extensions] = useMemo(() => {
        const tags: ITag[] = [];
        const extensions: ISubtitle[] = [];
        subtitle?.forEach((item) => {
            switch (item.type) {
                case 'accept_cancel': {
                    tags.push({
                        ...item,
                        icon: <Icon url={Assets.cardReceiveIcon.src} />,
                    });
                    break;
                }
                default: {
                    extensions.push(item);
                }
            }
        });
        return [tags, extensions];
    }, [subtitle]);

    return (
        <div>
            <h4 className="text-greyScale-80 text-heading-4-semibold">{name}</h4>

            <div className="mt-[16px] max-lg:mt-[12px]">
                <div className="flex flex-wrap gap-[6px]">
                    {tags.map((item, index) => {
                        return <TagWithIcon {...item} key={`${index}${item.title}`} />;
                    })}

                    {/* <TagWithIcon
                        icon={<Image src={Assets.voucherIcon} width={14} height={14} alt="" />}
                        title="Discount 10%"
                    />
                    <TagWithIcon
                        icon={<Icon url={Assets.groupIcon.src} />}
                        title="Price varies by group size"
                    /> */}
                </div>

                {extensions.length ? (
                    <div className="mt-[6px] flex flex-wrap gap-[6px]">
                        {extensions.map((item, index) => {
                            return (
                                <div
                                    key={index}
                                    className="rounded-[16px] bg-backgroundElevation-30 px-[10px] py-[6px] text-greyScale-80 text-tag1-semibold"
                                >
                                    {item.title}
                                </div>
                            );
                        })}
                    </div>
                ) : null}

                {highlight?.length ? (
                    <div className="mt-[32px]">
                        <h5 className="text-greyScale-80 text-heading-5-semibold">Highlight:</h5>

                        <div
                            className="mt-4 flex flex-col gap-[12px] rounded-[12px] p-4 text-greyScale-50 text-body1-regular max-lg:mt-[12px]"
                            style={{
                                backgroundImage: `url("${Assets.highlight2Bg.src}")`,
                                backgroundPosition: 'center right',
                                backgroundRepeat: 'no-repeat',
                                backgroundSize: 'cover',
                            }}
                        >
                            {compact(highlight).map((item, index) => {
                                return (
                                    <li key={index}>
                                        <span className="text-sub2-semibold">{item}</span>{' '}
                                    </li>
                                );
                            })}

                            {/* <li>
                            <span className="text-sub2-semibold">
                                Lake of the Restored Sword (Hoan Kiem Lake)
                            </span>{' '}
                            - We can pick up from hotels in Hanoi old quarter around 7.30 - 8.00 AM.
                            We can pick up from Hanoi opera house around 8.00 - 8.15 AM.
                        </li>
                        <li>
                            <span className="text-sub2-semibold">
                                Lake of the Restored Sword (Hoan Kiem Lake)
                            </span>{' '}
                            - We can pick up from hotels in Hanoi old quarter around 7.30 - 8.00 AM.
                            We can pick up from Hanoi opera house around 8.00 - 8.15 AM.
                        </li>
                        <li>
                            <span className="text-sub2-semibold">
                                Lake of the Restored Sword (Hoan Kiem Lake)
                            </span>{' '}
                            - We can pick up from hotels in Hanoi old quarter around 7.30 - 8.00 AM.
                            We can pick up from Hanoi opera house around 8.00 - 8.15 AM.
                        </li>
                        <li>
                            <span className="text-sub2-semibold">
                                Lake of the Restored Sword (Hoan Kiem Lake)
                            </span>{' '}
                            - We can pick up from hotels in Hanoi old quarter around 7.30 - 8.00 AM.
                            We can pick up from Hanoi opera house around 8.00 - 8.15 AM.
                        </li> */}
                        </div>
                    </div>
                ) : null}

                {description ? (
                    <div className="mt-[32px]">
                        <h5 className="text-greyScale-80 text-heading-5-semibold">Descriptions:</h5>

                        <div
                            dangerouslySetInnerHTML={{ __html: description }}
                            className="mt-4 bg-white text-greyScale-30 text-body1-regular"
                        />
                    </div>
                ) : null}

                <div className="mt-[32px] flex flex-wrap gap-4 max-xl:mt-2">
                    {shortVideo?.map((item, index) => {
                        return (
                            <div
                                key={item.preview}
                                onClick={() => {
                                    videoSliderRef.current?.open(index);
                                }}
                            >
                                <VideoThumbnail url={item.preview} />
                            </div>
                        );
                    })}
                </div>

                <VideoSlider videos={shortVideo} ref={videoSliderRef} />

                <div className="mt-[32px]">
                    <h5 className="text-greyScale-80 text-heading-5-semibold">Overviews:</h5>

                    <div
                        className={classNames(
                            'mt-4 flex flex-col rounded-[12px] px-4 py-2',
                            'text-greyScale-50 text-body1-regular ',
                            'bg-backgroundElevation-30',
                            'max-lg:mt-3 max-lg:!px-3 max-lg:py-1'
                        )}
                    >
                        {overview?.pick_up?.length ? (
                            <div className="border-b-[1px] border-white py-2 max-lg:border-white">
                                <div className="text-sub2-semibold">Pick up:</div>
                                <div className="mt-[2px]">
                                    {compact(overview?.pick_up).join(', ')}
                                </div>
                            </div>
                        ) : null}
                        <div className="border-b-[1px] border-white py-2 max-lg:border-white">
                            <div className="text-sub2-semibold">Group size:</div>
                            <div className="mt-[2px]">
                                {overview?.group_size?.min} - {overview?.group_size?.max}
                            </div>
                        </div>
                        {overview?.travel_type?.length ? (
                            <div className="border-b-[1px] border-white py-2 max-lg:border-white">
                                <div className="text-sub2-semibold">Travel style:</div>
                                <div className="mt-[2px]">
                                    {' '}
                                    {compact(overview.travel_type).join(', ')}
                                </div>
                            </div>
                        ) : null}
                        {overview?.lang?.length ? (
                            <div className="py-2">
                                <div className="text-sub2-semibold">Language:</div>
                                <div className="mt-[2px]">
                                    {overview?.lang?.length
                                        ? compact(overview.lang)
                                              .map((item) => {
                                                  return item?.name;
                                              })
                                              .join(', ')
                                        : ''}
                                </div>
                            </div>
                        ) : null}
                    </div>

                    {video_url ? (
                        <div className="mt-4">
                            <div className="aspect-[925/520] w-full overflow-hidden rounded-[12px] max-xl:h-auto max-lg:aspect-[343/193] max-lg:w-full ">
                                <iframe
                                    width="925"
                                    height="520"
                                    src={`https://www.youtube.com/embed/${getYoutubeId(video_url)}`}
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="h-full w-full"
                                ></iframe>
                            </div>
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export default OverViewSection;
