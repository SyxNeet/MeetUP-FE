import { yupResolver } from '@hookform/resolvers/yup';

import { DEFAULT_MAX_INPUT_LENGTH } from '@/common/constants';
import yup from '@/plugins/yup';

export const CustomerInfoSchema = yup.object().shape({
    date: yup.string().required(),
    address: yup.string().optional().max(DEFAULT_MAX_INPUT_LENGTH),
    whatsapp: yup
        .string()
        .required()
        .matches(/^[+]?[0-9\s]*$/, 'yup:custom.invalidPhone')
        .max(DEFAULT_MAX_INPUT_LENGTH),
    name: yup.string().required().max(DEFAULT_MAX_INPUT_LENGTH),
    email: yup.string().required().email().lowercase().max(DEFAULT_MAX_INPUT_LENGTH),
    messenger: yup.string().optional().max(DEFAULT_MAX_INPUT_LENGTH),
});

export const CustomerInfoResolver = yupResolver(CustomerInfoSchema);
