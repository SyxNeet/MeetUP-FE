import { PluginFunc } from 'dayjs';

declare module 'dayjs' {
    interface Dayjs {
        fmDDMMYYYY(separator?: string): string;
        shortDateWithYear(): string;
    }
}

export const displayPlugin: PluginFunc = (_, dayjsClass) => {
    dayjsClass.prototype.fmDDMMYYYY = function (separator = '-') {
        return this.format(`DD${separator}MM${separator}YYYY`);
    };
    dayjsClass.prototype.shortDateWithYear = function () {
        return this.format(`MMM D, YYYY`);
    };
};
