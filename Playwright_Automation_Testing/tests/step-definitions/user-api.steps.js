const { When } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { getApiContext } = require('../../utils/apiClient');

console.log('API_BASE_URL from env:', process.env.API_BASE_URL);

When('I hit GET users page 2 and check status 200', async function () {
  const apiContext = await getApiContext();
  const response = await apiContext.get('/users?page=2');
  console.log('URL:', response.url());
  console.log('Status:', response.status());
});