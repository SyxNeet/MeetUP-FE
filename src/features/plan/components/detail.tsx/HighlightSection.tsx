import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import Button from '@/components/base/Button/Button';
import Image from '@/components/base/Image';
import Card from '@/components/card/card';
import { tourImage } from '@/features/home/constants';

const highlightContents = [
    'Off the beaten track',
    'Motorbike tour with local driver',
    'Meeting more new friends',
    'Try Vietnam cuisine',
    'Meditation/ swimming on waterfall',
    'Family Dinner and more',
];

const highlights = [
    {
        title: 'Hoan Kiem Lake & Ngoc Son temple',
        imageUrl: tourImage,
    },
    {
        title: 'Hoan Kiem Lake & Ngoc Son temple',
        imageUrl: tourImage,
    },
    {
        title: 'Hoan Kiem Lake & Ngoc Son temple',
        imageUrl: tourImage,
    },
    {
        title: 'Hoan Kiem Lake & Ngoc Son temple',
        imageUrl: tourImage,
    },
    {
        title: 'Hoan Kiem Lake & Ngoc Son temple',
        imageUrl: tourImage,
    },
    {
        title: 'Hoan Kiem Lake & Ngoc Son temple',
        imageUrl: tourImage,
    },
    {
        title: 'Hoan Kiem Lake & Ngoc Son temple',
        imageUrl: tourImage,
    },
];

const HightLightCard = (props: { title: string; imageUrl: string }) => {
    return (
        <div>
            <Card
                className="group cursor-pointer rounded-[12px] shadow-green-12"
                subClassName="shadow-green-14 !p-0 rounded-[12px] w-full max-w-[211px] overflow-hidden max-lg:max-w-[100%]"
            >
                <div className="w-full max-w-[211px] overflow-hidden rounded-[12px] max-lg:max-w-[100%]">
                    <Image
                        src={props.imageUrl}
                        alt=""
                        width={221}
                        height={124}
                        className={classNames(
                            'aspect-[211/124] rounded-[12px] object-cover',
                            'transform transition-transform duration-300',
                            'group-hover:scale-105 group-hover:overflow-hidden',
                            'origin-center',
                            'max-lg:aspect-[166/93] max-lg:w-full'
                        )}
                    />
                </div>

                <div className="px-[14px] py-[12px] text-greyScale-80 text-sub3-semibold max-lg:px-[12px] max-lg:py-[8px]">
                    {props.title}
                </div>
            </Card>
        </div>
    );
};

function HighlightSection() {
    return (
        <div className="mt-8 max-xl:mt-[20px]">
            <div className="mb-4 flex items-center gap-[6px] max-xl:mb-2">
                <Image src={Assets.gradientStarIcon} alt="" />
                <h5 className="text-greyScale-80 text-heading-5-semibold ">Highlight:</h5>
            </div>
            <div
                className={classNames(
                    'mt-4 flex flex-col',
                    'gap-[8px] rounded-[12px] bg-right p-4 text-greyScale-50 text-body1-regular',
                    'max-xl:p-3'
                )}
                style={{ backgroundImage: `url("${Assets.highlight2Bg.src}")` }}
            >
                {highlightContents.map((item, index) => {
                    return (
                        <li className="list-none text-greyScale-40 text-body1-regular" key={index}>
                            - {item}
                        </li>
                    );
                })}
            </div>

            <div className="mt-4 flex gap-3 max-xl:mt-3 max-xl:gap-[10]">
                {/* <Avatar url={tourImage} />
                <Avatar url={tourImage} />
                <Avatar url={tourImage} />
                <Avatar url={tourImage} /> */}
            </div>

            <div className="mt-8 flex gap-2 max-xl:mt-[20px]">
                <Button
                    presetType="primary"
                    className="!w-[167px] !py-[15px] !text-button1-semibold max-lg:flex-1"
                >
                    Hot destination
                </Button>
                <Button
                    presetType="secondary"
                    className="!w-[167px] !py-[15px] !text-greyScale-80 !text-button1-regular max-lg:flex-1"
                >
                    Hidden gems
                </Button>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-x-[12px] gap-y-[12px] max-lg:mt-3 max-lg:grid-cols-2">
                {highlights.map((item, index) => {
                    return <HightLightCard {...item} key={index} />;
                })}
            </div>
        </div>
    );
}

export default HighlightSection;
