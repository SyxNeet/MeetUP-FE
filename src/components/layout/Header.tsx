import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { useRef } from 'react';

import { Assets } from '@/assets';
import { defaultTourParams } from '@/features/home/constants';
import { useHomePage } from '@/features/home/context/HomePageContext';
import { updateTourParamsUrl } from '@/features/home/helper';
import { useForm } from '@/plugins/hook-form';

import InputTextController from '../base/form/InputTextController';
import Image from '../base/Image';

const Header: React.FC = () => {
    const { t } = useTranslation('common', { keyPrefix: 'layout.header' });
    const searchRef = useRef<HTMLInputElement>(null);

    // const menuList = [
    //     {
    //         title: t('home'),
    //         link: '/',
    //     },
    //     {
    //         title: t('plan'),
    //         link: '/plan',
    //     },
    //     {
    //         title: t('about'),
    //         link: '/contact',
    //     },
    // ];
    const router = useRouter();
    const { action } = useHomePage();

    const { control, handleSubmit } = useForm({
        defaultValues: {
            keyword: decodeURI(router.query?.keyword?.toString() || ''),
        },
    });

    const onSubmit = handleSubmit((_data) => {
        window.scrollTo({
            top: 0,
            behavior: 'instant',
        });
        const { isUpdated, data } = updateTourParamsUrl({
            keyword: (_data.keyword || defaultTourParams.keyword) as string,
        });

        if (router.pathname !== '/') {
            router.push({
                pathname: '/',
                query: {
                    ...data,
                },
            });
        }

        if (isUpdated) {
            action.loadTours(data);
        }
    });

    return (
        <header className="sticky top-0 z-[100] w-full bg-white shadow-sm">
            <div className="bg-white shadow-xs">
                <div className="mx-auto w-full max-w-screen-xxl px-[100px] max-lg:px-4">
                    <div className="flex h-16 items-center justify-between gap-2">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link href={'/'}>
                                <Image
                                    src={Assets.logo}
                                    alt="logo"
                                    width={130}
                                    height={20}
                                    className="aspect-[100/30] max-md:w-[100px]"
                                />
                            </Link>
                        </div>

                        {/* Search bar */}
                        <div className="flex flex-1 items-center justify-center">
                            <div className="relative w-full max-w-lg">
                                <InputTextController
                                    ref={searchRef}
                                    name="keyword"
                                    control={control}
                                    placeholder={t('search')}
                                    leftIconProps={{
                                        url: Assets.searchIcon.src,
                                        size: 16,
                                        onClick: onSubmit,
                                        className: 'cursor-pointer text-greyScale-30',
                                    }}
                                    onBlur={onSubmit}
                                    onKeydown={(event) => {
                                        if (event.key === 'Enter') {
                                            onSubmit(event);
                                            setTimeout(() => {
                                                searchRef.current?.blur?.();
                                            }, 0);
                                        }
                                    }}
                                />
                            </div>
                        </div>

                        {/* Links */}
                        {/* <div className="flex items-center space-x-4 max-sm:hidden">
                            {menuList.map((item) => {
                                return (
                                    <Link
                                        href={item.link}
                                        className={classNames(
                                            'bg-backgroundElevation-20 text-sm font-medium',
                                            'hover:bg-primary-blue-500 hover:text-greyScale-0',
                                            'rounded-md px-3 py-2',
                                            'text-primary-blue-900',
                                            'transition-all duration-300'
                                        )}
                                        key={item.title}
                                    >
                                        {item.title}
                                    </Link>
                                );
                            })}
                        </div> */}

                        {/* Mobile menu button */}
                        {/* <div className="-mr-2 flex items-center sm:hidden">
                            <Menu as="div" className="relative">
                                {({ open }) => (
                                    <>
                                        <div>
                                            <Menu.Button className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 focus:bg-none">
                                                {open ? (
                                                    <Icon
                                                        url={Assets.menuIcon.src}
                                                        size={16}
                                                    ></Icon>
                                                ) : (
                                                    <Icon
                                                        url={Assets.menuIcon.src}
                                                        size={16}
                                                    ></Icon>
                                                )}
                                            </Menu.Button>
                                        </div>
                                        <Transition
                                            as={Fragment}
                                            enter="transition ease-out duration-100"
                                            enterFrom="transform opacity-0 scale-95"
                                            enterTo="transform opacity-100 scale-100"
                                            leave="transition ease-in duration-75"
                                            leaveFrom="transform opacity-100 scale-100"
                                            leaveTo="transform opacity-0 scale-95"
                                        >
                                            <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                                <div className="py-1">
                                                    {menuList.map((item) => {
                                                        return (
                                                            <Menu.Item key={item.title}>
                                                                {({ active }) => (
                                                                    <Link
                                                                        href={item.link}
                                                                        className={classNames(
                                                                            'block',
                                                                            'text-sm font-medium',
                                                                            'hover:bg-greyScale-20',
                                                                            'px-3 py-2',
                                                                            'text-greyScale-80',
                                                                            active
                                                                                ? 'bg-backgroundElevation-20'
                                                                                : ''
                                                                        )}
                                                                    >
                                                                        {item.title}
                                                                    </Link>
                                                                )}
                                                            </Menu.Item>
                                                        );
                                                    })}
                                                </div>
                                            </Menu.Items>
                                        </Transition>
                                    </>
                                )}
                            </Menu>
                        </div> */}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
