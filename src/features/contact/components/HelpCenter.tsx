import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import Accordion from '@/components/accordion/accordion';
import InputText from '@/components/base/Input/InputText';

const HelpCenter = () => {
    return (
        <div className="mt-[99px] max-md:mt-[32px]">
            <div className={classNames('mb-6 flex flex-center-between', 'max-md:flex-col ')}>
                <div className="max-w-[450px] max-xl:max-w-full">
                    <div className="mb-1 text-greyScale-30 text-heading-3-semibold max-xl:text-center">
                        Welcome to the Help Center
                    </div>
                    <div className="text-greyScale-30 text-body1-regular max-xl:text-center">
                        We're ready to help and answer any of your questions. We look forward to
                        hearing from you
                    </div>
                </div>
                <div className="min-w-[350px] max-md:mt-4 max-md:w-full">
                    <div className="search">
                        <InputText
                            label={'Search for a topic'}
                            placeholder={'Cancellation, meeting point, etc.'}
                            leftIconProps={{ url: Assets.searchIcon.src }}
                            rightIconProps={{ url: Assets.chevronDownIcon.src }}
                        />
                    </div>
                </div>
            </div>

            <div className="mb-3 text-greyScale-80 text-sub1-semibold">Or browse by topic</div>

            <div className="rounded-[12px] shadow-sm">
                <div className="rounded-[12px] px-4 py-1 shadow-xs">
                    <div className="border-b py-1">
                        <Accordion
                            title={'Plan, search and book'}
                            content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad sunt, illo eum assumenda, hic cum obcaecati amet fuga veniam repellendus molestias impedit dolorum eaque. Deleniti."
                            titleClassName="bg-backgroundElevation-5 !text-body1-regular"
                        />
                    </div>
                    <div className="border-b py-1">
                        <Accordion
                            title={'Plan, search and book'}
                            content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad sunt, illo eum assumenda, hic cum obcaecati amet fuga veniam repellendus molestias impedit dolorum eaque. Deleniti."
                            titleClassName="bg-backgroundElevation-5 !text-body1-regular"
                        />
                    </div>
                    <div className="border-b py-1">
                        <Accordion
                            title={'Plan, search and book'}
                            content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad sunt, illo eum assumenda, hic cum obcaecati amet fuga veniam repellendus molestias impedit dolorum eaque. Deleniti."
                            titleClassName="bg-backgroundElevation-5 !text-body1-regular"
                        />
                    </div>
                    <div className="border-b py-1">
                        <Accordion
                            title={'Plan, search and book'}
                            content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad sunt, illo eum assumenda, hic cum obcaecati amet fuga veniam repellendus molestias impedit dolorum eaque. Deleniti."
                            titleClassName="bg-backgroundElevation-5 !text-body1-regular"
                        />
                    </div>
                    <div className="border-b py-1">
                        <Accordion
                            title={'Plan, search and book'}
                            content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad sunt, illo eum assumenda, hic cum obcaecati amet fuga veniam repellendus molestias impedit dolorum eaque. Deleniti."
                            titleClassName="bg-backgroundElevation-5 !text-body1-regular"
                        />
                    </div>
                    <div className="py-1">
                        <Accordion
                            title={'Plan, search and book'}
                            content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad sunt, illo eum assumenda, hic cum obcaecati amet fuga veniam repellendus molestias impedit dolorum eaque. Deleniti."
                            titleClassName="bg-backgroundElevation-5 !text-body1-regular"
                        />
                    </div>
                </div>
            </div>

            <div
                className={classNames(
                    'mt-4 text-right text-greyScale-80 text-sub1-semibold',
                    'max-md:text-left'
                )}
            >
                Still need help? <span className="ml-1 text-primary-blue-500">Contact us</span>
            </div>
        </div>
    );
};

export default HelpCenter;
