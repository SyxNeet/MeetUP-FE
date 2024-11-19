import { DEFAULT_PAGE_LIMIT } from '@/common/constants';
import axiosInstance from '@/plugins/axios';
import { ApiService } from '@/plugins/axios/api';

import { ITourParams } from '../interfaces';

export class TourService extends ApiService {
    async getList(params: ITourParams) {
        try {
            const response = this.client.get(this.baseUrl + '/tours/filter', {
                params: {
                    ...params,
                    limit: params.limit || DEFAULT_PAGE_LIMIT,
                },
            });
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getSettingFilter() {
        try {
            const response = this.client.get(this.baseUrl + '/tours/tour-setting-filter');
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getDetailBySlug(id: string) {
        try {
            const response = this.client.get(this.baseUrl + `/tours/detail/slug/${id}`);
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }
    async getDetailById(id: string) {
        try {
            const response = this.client.get(this.baseUrl + `/tours/detail/${id}`);
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }
    async getWeather(id: string) {
        try {
            const response = this.client.get(this.baseUrl + `/tours/detail/${id}/weather`);
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }
    async getRelatedTours(id: string) {
        try {
            const response = this.client.get(this.baseUrl + `/tours/detail/${id}/related`, {
                params: {
                    limit: 4,
                    page: 1,
                },
            });
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getGifts(id: string) {
        try {
            const response = this.client.get(this.baseUrl + `/tours/detail/${id}/gift`, {
                params: {
                    limit: DEFAULT_PAGE_LIMIT,
                    page: 1,
                },
            });
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getUnavailableDates(id: string) {
        try {
            const response = this.client.get(this.baseUrl + `/tours/detail/${id}/calendar`);
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getTripAdvisorReviews(id: string) {
        try {
            const response = this.client.get(
                this.baseUrl + `/tours/detail/${id}/reviews-tripadvisor`
            );
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }
    async getGoogleReviews(id: string) {
        try {
            const response = this.client.get(this.baseUrl + `/tours/detail/${id}/reviews-google`);
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }
}

export const tourService = new TourService(axiosInstance, { baseUrl: 'app' });
