import { Assets } from '@/assets';

import Button from '../base/Button/Button';
import { Icon } from '../base/icon/icon';

export interface IModalHeaderProps {
    title?: string;
    showCloseIcon?: boolean;
    onClickClose?: () => void;
}
function ModalHeader(props: IModalHeaderProps) {
    const { title, showCloseIcon, onClickClose } = props;
    return (
        <div className="shadow-sm">
            <div className="flex shadow-xs flex-center-between">
                {title && (
                    <div className="pl-4 text-greyScale-80 text-sub1-semibold  ">{title}</div>
                )}

                {showCloseIcon && (
                    <Button onClick={onClickClose} className="!p-4  hover:text-greyScale-5 ">
                        <Icon
                            url={Assets.closeIcon.src}
                            className="aspect-square text-greyScale-80"
                            size={20}
                        />
                    </Button>
                )}
            </div>
        </div>
    );
}

export default ModalHeader;
