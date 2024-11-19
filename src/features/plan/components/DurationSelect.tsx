import { classNames } from '@/common/helpers';
import CheckboxItem from '@/components/list-item/CheckboxItem';
import MultipleSelectModal from '@/components/modal/MultiSelectModal';
import { IMultiSelectProps, MultiSelect } from '@/components/select/MultipleSelect';

interface IProps extends IMultiSelectProps {}

function DurationSelect(props: IProps) {
    return (
        <div>
            <div className="block max-lg:hidden">
                <MultiSelect {...props} listBoxClassName="grid grid-cols-2 gap-[8px]" />
            </div>
            <div className="hidden max-lg:block">
                <MultipleSelectModal
                    {...props}
                    listBoxClassName="grid grid-cols-2 gap-[8px]"
                    renderOptionItem={(item, { selected }) => {
                        return (
                            <>
                                <CheckboxItem
                                    label={`${item.label} `}
                                    checked={selected}
                                    className={classNames('flex-1 rounded-[12px] px-[36px]')}
                                />
                            </>
                        );
                    }}
                />
            </div>
        </div>
    );
}

export default DurationSelect;
