import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from '@reduxjs/toolkit/query'
// import { registerAPI } from "./services/auth/registerAPI";
// import { verifyAPI } from "./services/auth/verifyAPI";
// import { loginAPI } from "./services/auth/loginAPI";
// import { refreshAPI } from "./services/auth/refreshTokenAPI";
// import { logoutAPI } from "./services/auth/logoutAPI";
import { galleryAPI } from "./services/gallery/galleryAPI";
import { courseAPI } from "./services/course/courseAPI";
import { teacherAPI } from "./services/teacher/teacherAPI";
import { videoAPI } from "./services/gallery/videoAPI";
import { educationAPI } from "./services/education/educationAPI";
// import { panelAPI } from "./services/auth/Panel";



const store = configureStore({
    reducer:{
        // [registerAPI.reducerPath]: registerAPI.reducer,
        // [verifyAPI.reducerPath]: verifyAPI.reducer,
        // [loginAPI.reducerPath]: loginAPI.reducer,
        // [refreshAPI.reducerPath]: refreshAPI.reducer,
        // [logoutAPI.reducerPath]: logoutAPI.reducer,
        [galleryAPI.reducerPath]: galleryAPI.reducer,
        [courseAPI.reducerPath]: courseAPI.reducer,
        [teacherAPI.reducerPath]: teacherAPI.reducer,
        [videoAPI.reducerPath]: videoAPI.reducer,
        [educationAPI.reducerPath]: educationAPI.reducer,
        // [panelAPI.reducerPath]: panelAPI.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
        // .concat(registerAPI.middleware)
        // .concat(verifyAPI.middleware)
        // .concat(loginAPI.middleware)
        // .concat(refreshAPI.middleware)
        // .concat(logoutAPI.middleware)
        .concat(galleryAPI.middleware)
        .concat(courseAPI.middleware)
        .concat(teacherAPI.middleware)
        .concat(videoAPI.middleware)
        .concat(educationAPI.middleware)
        // .concat(panelAPI.middleware)
    
})
setupListeners(store.dispatch)

export default store;