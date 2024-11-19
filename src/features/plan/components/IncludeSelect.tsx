import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import InputText from '@/components/base/Input/InputText';
import SimpleCheckboxItem from '@/components/list-item/SimpleCheckboxItem';
import MultipleSelectModal from '@/components/modal/MultiSelectModal';
import { IMultiSelectProps, MultiSelect } from '@/components/select/MultipleSelect';

interface IProps extends IMultiSelectProps {}

function IncludeSelect(props: IProps) {
    return (
        <div>
            <div className="block max-lg:hidden">
                <MultiSelect
                    {...props}
                    listBoxClassName="grid grid-cols-3 gap-1 shadow-lg p-3 rounded-[12px] mt-3"
                    topComponent={
                        <div className="w-full">
                            <InputText
                                label={''}
                                placeholder={'Search'}
                                leftIconProps={{
                                    url: Assets.searchIcon.src,
                                    size: 16,
                                }}
                            />
                        </div>
                    }
                    renderOptionItem={(data, { selected, active }) => {
                        return (
                            <SimpleCheckboxItem
                                label={data.label}
                                checked={selected}
                                className={classNames(
                                    'h-full flex-1 items-center rounded-[4px] px-[4px] py-[4px]',
                                    active ? 'bg-primary-blue-50' : ''
                                )}
                            />
                        );
                    }}
                />
            </div>
            <div className="hidden max-lg:block">
                <MultipleSelectModal
                    {...props}
                    topComponent={
                        <InputText
                            label={''}
                            placeholder={'Search'}
                            leftIconProps={{
                                url: Assets.searchIcon.src,
                                size: 16,
                            }}
                        />
                    }
                    listBoxClassName="grid grid-cols-3 gap-1 shadow-lg p-3 rounded-[12px] mt-3"
                    renderOptionItem={(item, { selected }) => {
                        return (
                            <SimpleCheckboxItem
                                label={item.label}
                                checked={selected}
                                className={classNames(
                                    'h-full flex-1 items-center rounded-[4px] px-[4px] py-[4px]'
                                )}
                            />
                        );
                    }}
                />
            </div>
        </div>
    );
}

export default IncludeSelect;
