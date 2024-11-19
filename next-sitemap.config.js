/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
    generateRobotsTxt: true,
    exclude: ['/server-sitemap.xml'],
    robotsTxtOptions: {
        // additionalSitemaps: [
        //   `${process.env.NEXT_PUBLIC_SITE_URL}/server-sitemap.xml`,
        // ],
        policies: [
            {
                userAgent: '*',
                allow: '/',
            },
            {
                userAgent: '*',
                disallow: ['/404', '/500'],
            },
        ],
    },
};
