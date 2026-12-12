import { create } from 'axios';

import { env } from '@/shared/config/env';

export const rawApiClient = create({
  baseURL: env.API_BASE_URL,
  timeout: 15_000,

  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});
