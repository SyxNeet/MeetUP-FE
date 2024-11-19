import { get, map } from 'lodash';

export const convertToUnavailableDatesData = (data: any): string[] => {
    const items = map(get(data, 'data', []), (item) => item);
    return items;
};
