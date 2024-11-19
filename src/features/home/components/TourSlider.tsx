import { ImageProps } from 'next/image';

import Carousel, { ICarouselProps } from '@/components/base/Carousel/Carousel';
import Image from '@/components/base/Image';

interface IProps<T> extends ICarouselProps<T> {
    imageProps?: Partial<ImageProps>;
}

function TourSlider(props: IProps<{ url: string }>) {
    const { imageProps, ...rest } = props;
    return (
        <Carousel {...rest}>
            {({ data }) => {
                return (
                    <Image
                        src={data.url}
                        alt={`Tour`}
                        className="block h-auto w-full bg-center"
                        width={1400}
                        height={420}
                        draggable={true}
                        {...imageProps}
                    />
                );
            }}
        </Carousel>
    );
}

export default TourSlider;
