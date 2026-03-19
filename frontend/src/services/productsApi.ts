import { api } from './api';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
};

export const productsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => '/products',
      transformResponse: (response: { success: boolean; data: Product[] }) =>
        response.data,
      providesTags: ['Products'],
    }),

    getProductById: builder.query<Product, string>({
      query: (id) => `/products/${id}`,
      transformResponse: (response: { success: boolean; data: Product }) =>
        response.data,
    }),
  }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productsApi;