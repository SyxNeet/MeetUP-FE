import { IBodyResponse } from '@/common/interfaces';

export interface ISitemapItem {
    slug: string;
}

export interface IRedirectInfo {
    currentPath: string;
    redirectPath: string;
    statusCode: number;
}

export interface ISitemapField {
    loc: string;
    changeFrequency: string;
    priority: number;
}

export interface IOverviewSitemap {}

export type ISitemapResponse = IBodyResponse<IOverviewSitemap>;
export type IRedirectResponse = IBodyResponse<IRedirectInfo[]>;
