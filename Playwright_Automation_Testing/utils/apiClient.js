const { request } = require('@playwright/test');

const BASE_URL = process.env.API_BASE_URL || 'https://reqres.in/api';

async function getApiContext() {
  return await request.newContext({
    baseURL: BASE_URL,
    extraHTTPHeaders: {
      'x-api-key': process.env.REQRES_API_KEY || 'free_user_3HiffeJj4Rk1eXLhycp0HMC547l',
      'Content-Type': 'application/json'
    }
  });
}

module.exports = { getApiContext };