import React, { Suspense } from 'react';
import store from './redux/store';
// import Index from './components/Index';
import { Provider } from "react-redux";
import TopHeader from "./components/TopHeader"
import BaseHeader from "./components/BaseHeader"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
// import AuthRoutes from './AuthRoutes';
import Footer from './components/Footer';
import { SearchProvider } from './components/SearchContext';
import CourseDetail from './pages/course/CourseDetail';
import TeacherDetail from './pages/teacher/TeacherDetail'
import VideoList from './components/VideoList';
// import Profile from './pages/Profile/Profile';

// import Course from './pages/Profile/Course';
import CourseList from './components/CourseList';
import TeacherList from './components/TeacherList';
import About from './pages/about/About';
// import Update from './pages/Profile/Update';
import Loading from './components/Loading';
import Branch from './components/Branch';

// const Index = React.lazy(() => import('./components/Index'));

const Index = React.lazy(() => {
  return new Promise(resolve => {
    setTimeout(() => resolve(import("./components/Index")), 5000);
  });
});


function App() {
  return (

    <div className=' font-Yekan-Bakh !bg-[#f8fafc]'>
      <SearchProvider>
        <Provider store={store}>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/branch-info" element={
                <>
                  <TopHeader />
                  <BaseHeader />
                    <Branch />
                    {/* <Footer /> */}
                </>
              } />
              <Route path="/" element={
                <>

                  <TopHeader />
                  <BaseHeader />
                  <Suspense fallback={<Loading />}>
                    <Index />
                    <Footer />
                  </Suspense>

                </>
              } />
              <Route path="/contact" element={
                <>
                  <TopHeader />
                  <BaseHeader />
                </>
              } />
              <Route path="/video/:type" element={
                <>
                  <Suspense fallback={<Loading />}>
                    <TopHeader />
                    <BaseHeader />
                    <VideoList />
                    <Footer />
                  </Suspense>
                </>
              } />
              <Route path="/course/:id" element={
                <>

                  <TopHeader />
                  <BaseHeader />
                  <CourseDetail />
                  <Footer />

                  {/* <Contct /> */}
                </>
              } />
              <Route path="/teacher/:slug" element={
                <>

                  <TopHeader />
                  <BaseHeader />
                  <TeacherDetail />
                  <Footer />

                  {/* <Contct /> */}
                </>
              } />

              {/* <Route path="/panel" element={
                <>

                  <TopHeader />
                  <BaseHeader />
                  <Profile />
                  <Footer />
                </>
              } /> */}

              {/* <Route path="/user-course" element={
                <>

                  <TopHeader />
                  <BaseHeader />
                  <Course />
                  <Footer />

                </>
              } /> */}
              {/* <Route path="/user-update" element={
                <>

                  <TopHeader />
                  <BaseHeader />
                  <Update />
                  <Footer />

                </>
              } /> */}
              {/* <Route path="/courses/:type" element={
                <>
                  <TopHeader />
                  <BaseHeader />
                  <CourseList />
                  <Footer />
                </>
              } /> */}
              <Route path="/courses" element={
                <>
                  <TopHeader />
                  <BaseHeader />
                  <CourseList />
                  <Footer />
                </>
              } />
              <Route path="/branch/:id" element={
                <>

                  <TopHeader />
                  <BaseHeader />
                  <TeacherList />
                  <Footer />

                </>
              } />
              <Route path="/about" element={
                <>

                  <TopHeader />
                  <BaseHeader />
                  <About />
                  <Footer />

                </>
              } />
            </Routes>
          </BrowserRouter>
        </Provider>
      </SearchProvider>
    </div>

  );
}

export default App;
