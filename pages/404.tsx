import { useRouter } from 'next/router';
import { useEffect } from 'react';

function NotFoundPage() {
    const router = useRouter();

    useEffect(() => {
        router.push('/');
    }, [router]);

    return (
        <>
            <div className="mt-[50px] text-center text-black text-heading-5-bold">
                Not Found Page
            </div>
            <div className="text-center text-black">Redirecting to the home page...</div>
        </>
    );
}

export default NotFoundPage;
