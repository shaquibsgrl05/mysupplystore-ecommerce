import { api } from './api';

export type CreateOrderPayload = {
  items: {
    productId: string;
    quantity: number;
  }[];
};

export type Order = {
  id: string;
  totalAmount: number;
  createdAt: string;
  items: {
    id: string;
    quantity: number;
    price: number;
    product: {
      id: string;
      name: string;
      image: string;
      category: string;
    };
  }[];
};

export const ordersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query<Order[], void>({
      query: () => '/orders',
      transformResponse: (response: { success: boolean; data: Order[] }) =>
        response.data,
      providesTags: ['Orders'],
    }),

    createOrder: builder.mutation<Order, CreateOrderPayload>({
      query: (body) => ({
        url: '/orders',
        method: 'POST',
        body,
      }),
      transformResponse: (response: { success: boolean; data: Order }) =>
        response.data,
      invalidatesTags: ['Orders'],
    }),
  }),
});

export const { useGetOrdersQuery, useCreateOrderMutation } = ordersApi;