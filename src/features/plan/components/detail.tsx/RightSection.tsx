import DownloadAppMobile from '@/features/home/components/DownloadAppMobile';

import BudgetSection from './BudgetSection';

function RightSection() {
    return (
        <div>
            <BudgetSection />

            <div className="mt-3">
                <DownloadAppMobile />
            </div>
        </div>
    );
}

export default RightSection;
