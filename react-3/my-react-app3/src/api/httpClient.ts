import axios from 'axios'
import { env } from '../config/env'

export const httpClient = axios.create({
  baseURL: 'https://api.unsplash.com',
  timeout: 10000,
  headers: {
    'Accept-Version': 'v1',
    Authorization: `Client-ID ${env.unsplashAccessKey}`,
  },
})
