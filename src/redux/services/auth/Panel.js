import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query'

export const panelAPI = createApi({ 
    reducerPath: 'panelAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://api.momtaz-academy.ir'}),
    endpoints: (builder) => ({
        getPanel: builder.query({
            query: (userId)=>`/accounts/panel/${userId}`,
            providesTags: 'panel',
        }),

        getScore: builder.query({
            query: (userId)=>`/accounts/score/${userId}`,
            providesTags: 'score',
        }),
    })
    
})
export const {useGetPanelQuery, useGetScoreQuery} = panelAPI;

