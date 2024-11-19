import { ImageProps } from 'next/image';

import Carousel, { ICarouselProps } from '@/components/base/Carousel/Carousel';
import Image from '@/components/base/Image';

interface IProps<T> extends ICarouselProps<T> {
    imageProps?: Partial<ImageProps>;
}

function PlanSlider(props: IProps<{ url: string }>) {
    const { imageProps, ...rest } = props;
    return (
        <Carousel {...rest} className="!rounded-[0px]">
            {({ data }) => {
                return (
                    <div className="relative">
                        <Image
                            src={data.url}
                            alt={`Tour`}
                            className="block aspect-[1600/436] h-auto w-full  max-md:aspect-[375/211]"
                            width={1600}
                            height={420}
                            {...imageProps}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex-center">
                            <div className="text-center text-heading-2-semibold max-md:text-heading-5-semibold">
                                TRAVEL PLAN BY
                                <br />
                                VIET NAM LOCAL EXPERIENCE
                            </div>
                        </div>
                    </div>
                );
            }}
        </Carousel>
    );
}

export default PlanSlider;
