import { IBodyResponse } from '@/common/interfaces';
import axiosInstance from '@/plugins/axios';
import { ApiService } from '@/plugins/axios/api';

import { IOrderBody } from './interface';

export class OrderService extends ApiService {
    async createOrder(body: IOrderBody) {
        try {
            const response = this.client.post(this.baseUrl + '/order/web', body);
            return response as Promise<IBodyResponse<any>>;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getDetail(id: string) {
        try {
            const response = this.client.get(this.baseUrl + `/order/web/${id}`);
            return response as Promise<IBodyResponse<any>>;
        } catch (error) {
            this.handleError(error);
        }
    }
}

export const orderService = new OrderService(axiosInstance, { baseUrl: 'app' });
