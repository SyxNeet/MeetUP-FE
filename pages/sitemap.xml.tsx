import { GetServerSideProps } from 'next';

import { convertToTourListData } from '@/features/home/helper';
import { tourService } from '@/features/home/services/tour.service';
import { ISitemapField } from '@/features/sitemap/interfaces';

export default function sitemap() {}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const tourResponse = await tourService.getList({
        travel_type: 'all',
        limit: 20,
        duration: 'all',
        duration_symbol: 'all',
        sort: 'all',
        page: 1,
    });
    const hostname = process.env.NEXT_PUBLIC_SITE_URL || '';

    const tourList = convertToTourListData(tourResponse?.data?.items);

    const pages: ISitemapField[] = [
        {
            loc: `${hostname}/`,
            changeFrequency: 'daily',
            priority: 1,
        },
    ];

    const tourPages: ISitemapField[] = tourList.map((item) => {
        return {
            loc: `${hostname}/tour/${item.slug}`,
            changeFrequency: 'daily',
            priority: 1,
        };
    });

    ctx.res.setHeader('Content-Type', 'text/xml');
    ctx.res.write(generateSitemap([...pages, ...tourPages]));
    ctx.res.end();
    return {
        props: {},
    };
};

const generateSitemap = (allPages: ISitemapField[]) => {
    return `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
    ${allPages.map((page: ISitemapField) => {
        return `<url>
                <loc>${page.loc}</loc>
                <lastmod>${new Date().toISOString()}</lastmod>
                <changefreq>${page.changeFrequency}</changefreq>
                <priority>${page.priority}</priority>
              </url>`;
    })}
    </urlset>`;
};
