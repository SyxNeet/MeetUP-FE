import { Assets } from '@/assets';
import { useContainerWidth } from '@/common/hook/useContainerWidth';
import Image from '@/components/base/Image';
import Card from '@/components/card/card';
import { tourImage } from '@/features/home/constants';

const shortVideos = [
    {
        title: 'Ha Giang Loop Tour - HaGiang Motorventures',
        thumbnail: tourImage,
        duration: '2:23',
    },
    {
        title: 'Ha Giang Loop Tour - HaGiang Motorventures',
        thumbnail: tourImage,
        duration: '2:23',
    },
    {
        title: 'Ha Giang Loop Tour - HaGiang Motorventures',
        thumbnail: tourImage,
        duration: '2:23',
    },
    {
        title: 'Ha Giang Loop Tour - HaGiang Motorventures',
        thumbnail: tourImage,
        duration: '2:23',
    },
    {
        title: 'Ha Giang Loop Tour - HaGiang Motorventures',
        thumbnail: tourImage,
        duration: '2:23',
    },
];

const advices = [
    '- Off the beaten track',
    '- Motobike tour with local driver',
    '- Meeting more new friends',
    '- Try Vietnam cuisine',
    '- Meditation/ swimming on waterfall',
    '- Family Dinner and more',
];

const VideoCard = (props: { title: string; thumbnail: string; duration: string }) => {
    const { title, thumbnail, duration } = props;
    return (
        <div className="w-full min-w-[213px] max-w-[213px] max-lg:min-w-[133px]">
            <div className="relative">
                <Image
                    src={thumbnail}
                    alt=""
                    width={213}
                    height={378}
                    className="aspect-[213/378] rounded-[12px] object-cover max-lg:aspect-[133/236] max-lg:w-[133px]"
                    draggable={false}
                />
                <div className="absolute bottom-[12px] right-[12px] rounded-[20px] bg-white px-[7.5px] py-[4px] text-greyScale-80 text-tag2-medium">
                    {duration}
                </div>
            </div>
            <div className="mt-3 text-greyScale-80 text-sub2-semibold max-xl:mt-[6px]">{title}</div>
        </div>
    );
};

function ThingToDoSection() {
    const { containerRef, maxWidth } = useContainerWidth();
    return (
        <div className="mt-8 max-xl:mt-[20px]">
            <div className="mb-4 flex items-center gap-[6px] max-xl:mb-2">
                <Image src={Assets.gradientCheckIcon} alt="" />
                <h5 className="text-greyScale-80 text-heading-5-semibold ">Things to do:</h5>
            </div>

            <Card
                subClassName="!pr-0 !pb-[8px] max-xl:shadow-none max-xl:!p-0"
                className="max-xl:shadow-none"
            >
                <div ref={containerRef}>
                    <div className="flex gap-3 overflow-x-auto pb-2" style={{ maxWidth }}>
                        {shortVideos.map((item, index) => {
                            return <VideoCard {...item} key={index} />;
                        })}
                    </div>
                </div>
            </Card>

            <div className="mb-4 mt-[32px] flex items-center gap-[6px] max-xl:mb-3 max-xl:mt-[16px]">
                <Image src={Assets.gradientCheckIcon} alt="" />
                <h5 className="text-greyScale-80 text-heading-5-semibold ">Local advices:</h5>
            </div>

            <div className="flex flex-col gap-2 rounded-[12px] bg-backgroundElevation-20 p-3">
                {advices.map((item, index) => {
                    return (
                        <div className="text-greyScale-40 text-body1-regular" key={index}>
                            {item}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default ThingToDoSection;
