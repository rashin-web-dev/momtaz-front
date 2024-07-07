import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const galleryAPI = createApi({ 
    reducerPath: 'galleryAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://api.momtaz-academy.ir/'}),
    endpoints: (builder) => ({
        getPicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type__slug=header',
            providesTags: ['picture'],
        }),
        getmobilePicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type__slug=mobile-header',
            providesTags: ['picture'],
        }),

    })
})
export const {useGetPictureQuery, useGetmobilePictureQuery} = galleryAPI;