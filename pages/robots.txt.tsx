import { GetServerSideProps } from 'next';

export default function robots() {}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const hostname = process.env.NEXT_PUBLIC_SITE_URL;

    ctx.res.setHeader('Content-Type', 'text/txt');
    ctx.res.write(`
    # *
    User-agent: *
    Allow: /

    # *
    User-agent: *
    Disallow: /404
    Disallow: /500

    # Sitemaps
    Sitemap: ${hostname}/sitemap.xml
    `);
    ctx.res.end();
    return {
        props: {},
    };
};
