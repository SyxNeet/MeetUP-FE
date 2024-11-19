import { useTranslation } from 'next-i18next';

import { classNames } from '@/common/helpers';

export function NoData() {
    const { t } = useTranslation('common');
    return (
        <div className={classNames('w-full p-4 text-center', 'text-greyScale-30')}>
            {t('noData')}{' '}
        </div>
    );
}
