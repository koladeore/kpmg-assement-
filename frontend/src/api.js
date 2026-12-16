import { configureStore } from '@reduxjs/toolkit'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/api/tasks' }),
  tagTypes: ['Tasks'],
  endpoints: build => ({
    tasks: build.query({
      query: () => '',
      providesTags: ['Tasks']
    }),
    create: build.mutation({
      query: body => ({ url: '', method: 'POST', body }),
      invalidatesTags: ['Tasks']
    }),
    update: build.mutation({
      query: ({ id, status }) => ({ url: String(id), method: 'PUT', body: { status } }),
      invalidatesTags: ['Tasks']
    }),
    remove: build.mutation({
      query: id => ({ url: String(id), method: 'DELETE' }),
      invalidatesTags: ['Tasks']
    })
  })
})

export const store = configureStore({
  reducer: { [api.reducerPath]: api.reducer },
  middleware: defaults => defaults().concat(api.middleware)
})
