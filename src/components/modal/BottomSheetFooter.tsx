import Button from '@/components/base/Button/Button';

interface IProps {
    onClickReset?: () => void;
    onClickApply: () => void;
}

function BottomSheetFooter(props: IProps) {
    const { onClickApply, onClickReset } = props;
    return (
        <div className="shadow-sm">
            <div className="mt-[96px] p-4 shadow-xs flex-center-between">
                <Button
                    className="!px-0 text-greyScale-30 text-button2-semibold"
                    onClick={onClickReset}
                >
                    Reset all
                </Button>

                <Button
                    presetType="primary"
                    className="!rounded-[54px] !px-[18px] !py-[12px] !text-button1-semibold"
                    onClick={onClickApply}
                >
                    Show result
                </Button>
            </div>
        </div>
    );
}

export default BottomSheetFooter;
