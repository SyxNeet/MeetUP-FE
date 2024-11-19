import { Assets } from '@/assets';
import Image from '@/components/base/Image';
import { tourImage } from '@/features/home/constants';

function DescriptionSection() {
    return (
        <div>
            <div className="mt-[24px]">
                <div className="relative">
                    <Image
                        src={tourImage}
                        alt=""
                        width={1920}
                        height={195}
                        className="aspect-[925/195] rounded-[12px] object-cover max-xl:aspect-[343/104] max-xl:w-full"
                    />
                    <div className="absolute left-[40px] top-[50%] translate-y-[-50%] max-xl:left-[50%] max-xl:translate-x-[-50%]">
                        <Image
                            src={Assets.gradientLocationIcon}
                            alt=""
                            className="text-primary-blue-gradient object-cover  max-xl:mx-auto"
                        />

                        <div className="mt-[6px] text-greyScale-0 text-heading-5-semibold max-xl:text-center">
                            Ha Noi
                        </div>
                        <div className="mt-[2px] text-greyScale-0 text-sub2-semibold max-xl:text-center">
                            (3-4 days)
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-8">
                <div className="mb-4 flex items-center gap-[6px] max-xl:mb-2">
                    <Image src={Assets.gradientNoteIcon} alt="" />
                    <h5 className="text-greyScale-80 text-heading-5-semibold ">Description:</h5>
                </div>
                <div className="text-greyScale-30 text-body1-regular">
                    Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying
                    out print, graphic or web designs. The passage is attributed to an unknown
                    typesetter in the 15th century who is thought to
                </div>
            </div>
        </div>
    );
}

export default DescriptionSection;
