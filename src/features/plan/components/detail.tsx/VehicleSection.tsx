import Image from 'next/image';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';

function VehicleSection() {
    return (
        <div className="mt-8 ">
            <div className="relative h-[4px] w-full bg-secondary-gradient">
                <div
                    className={classNames(
                        'absolute left-[50%] h-[36px] w-[36px] translate-x-[-50%] flex-center',
                        ' rounded-full bg-primary-blue-500',

                        'translate-y-[-50%]'
                    )}
                >
                    <Image src={Assets.motorBikeIcon} alt={''} />
                </div>
            </div>

            <div className="mx-auto mt-4 max-w-[522px] text-center text-greyScale-30 text-body1-regular">
                Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out
                print, graphic or web designs.
            </div>
        </div>
    );
}

export default VehicleSection;
