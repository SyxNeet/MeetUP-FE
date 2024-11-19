import axiosInstance from '@/plugins/axios';
import { ApiService } from '@/plugins/axios/api';

class AppService extends ApiService {
    async getAppConfig() {
        try {
            const response = await this.client.get(this.baseUrl + `/app-config`);
            return response;
        } catch (error) {
            this.handleError(error);
        }
    }
}

export const appService = new AppService(axiosInstance, { baseUrl: 'app' });
