import { Assets } from '@/assets';

export const weatherIconMapping = {
    '01d': Assets.clearSkyIcon,
    '02d': Assets.flewCloudsIcon,
    '03d': Assets.scatteredCloudsIcon,
    '04d': Assets.brokenCloudsIcon,
    '09d': Assets.showerRainIcon,
    '10d': Assets.rainIcon,
    '11d': Assets.thunderStormIcon,
    '13d': Assets.snowIcon,
    '50d': Assets.mistIcon,
};
export enum ReviewPlatform {
    TRIPADVISOR = 'Tripadvisor',
    GOOGLE = 'Google',
}
