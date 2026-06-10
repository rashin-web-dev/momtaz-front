import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const galleryAPI = createApi({ 
    reducerPath: 'galleryAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://momtaz.onrender.com/'}),
    tagTypes: ['picture'],
    endpoints: (builder) => ({
        getPicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type__slug=header',
            providesTags: ['picture'],
        }),
        getmobilePicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type__slug=mobile-header',
            providesTags: ['picture'],
        }),
         getLearnPicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type__slug=learn',
            providesTags: ['picture'],
        }),
        getStudentPicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type__slug=student',
            providesTags: ['picture'],
        }),
         getSchoolPicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type__slug=school',
            providesTags: ['picture'],
        }),
        getGalleryPicture: builder.query({
            query: ()=>'gallery/picture/?is_active=true&media_type__slug=gallery',
            providesTags: ['picture'],
        }),

    })
})
export const {useGetPictureQuery, useGetmobilePictureQuery, useGetGalleryPictureQuery, useGetLearnPictureQuery, useGetSchoolPictureQuery, useGetStudentPictureQuery} = galleryAPI;