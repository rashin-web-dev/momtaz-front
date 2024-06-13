import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const galleryAPI = createApi({ 
    reducerPath: 'galleryAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://api.momtaz-academy.ir/'}),
    endpoints: (builder) => ({
        getPicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type=5',
            providesTags: ['picture'],
        }),

    })
})
export const {useGetPictureQuery,} = galleryAPI;