const { i18n } = require('./next-i18next.config');

module.exports = {
    i18n,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 's3.wingolf.vn',
                port: '', // If there's no specific port, you can leave this as an empty string
                pathname: '**', // Use "**" to allow all paths from this hostname
            },
            {
                protocol: 'https',
                hostname: 'cdn.meetup.travel',
                port: '', // If there's no specific port, you can leave this as an empty string
                pathname: '**', // Use "**" to allow all paths from this hostname
            },
            {
                protocol: 'https',
                hostname: 'openweathermap.org',
                port: '', // If there's no specific port, you can leave this as an empty string
                pathname: '**', // Use "**" to allow all paths from this hostname
            },
        ],
    },
};
