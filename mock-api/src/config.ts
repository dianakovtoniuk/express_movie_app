export const config = {
  port: Number(process.env.PORT) || 3030,
  apiKey: process.env.MOCK_API_KEY ?? '123456789',
  pageSize: 20,
};
