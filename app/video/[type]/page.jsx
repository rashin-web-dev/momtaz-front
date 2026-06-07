'use client'
import React, { useEffect, useState } from 'react'
import { useGetLearnVideosQuery } from "../../../src/redux/services/gallery/videoAPI"
import { useGetSchoolVideosQuery } from "../../../src/redux/services/gallery/videoAPI"
import { useGetStudentVideosQuery } from "../../../src/redux/services/gallery/videoAPI"
// import "react-html5video/dist/styles.css"
import TopHeader from '../../../src/components/TopHeader'
import BaseHeader from '../../../src/components/BaseHeader'
import Footer from '../../../src/components/Footer'

function VideoPage({ params }) {
    const type = React.use(params).type
    const { data: learn_vid } = useGetLearnVideosQuery()
    const { data: school_vid } = useGetSchoolVideosQuery()
    const { data: student_vid } = useGetStudentVideosQuery()
    const [videos, setVideos] = useState(null)
    const [value, setValue] = useState(0)

    const levelType = (val) => {
        switch (val) {
            case 0:
                return setVideos(learn_vid)
            case 1:
                return setVideos(student_vid)
            case 2:
                return setVideos(school_vid)
            default:
                break
        }
    }

    const paramType = (type) => {
        switch (type) {
            case "learn":
                return setVideos(learn_vid), setValue(0)
            case "student":
                return setVideos(student_vid), setValue(1)
            case "school":
                return setVideos(school_vid), setValue(2)
            default:
                break
        }
    }

    function CustomTabPanel({ children, value, index, ...other }) {
        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                id={`simple-tabpanel-${index}`}
                aria-labelledby={`simple-tab-${index}`}
                {...other}
            >
                {value === index && <div style={{ padding: 24 }}>{children}</div>}
            </div>
        )
    }

    useEffect(() => {
        paramType(type)
    }, [type])

    return (
        <>
            <TopHeader />
            <BaseHeader />
            <div dir="rtl" className="max-w-[80%] m-auto pt-[10rem]">
                <div style={{ width: "100%" }}>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                            <button
                                onClick={() => { setValue(0); setVideos(learn_vid) }}
                                className={`px-6 py-0 h-10 ml-2 my-3 rounded ${value === 0 ? 'bg-grey' : 'bg-gold'}`}
                            >
                                <span className={`${value === 0 ? 'text-gold font-semibold' : 'text-grey font-semibold'}`}>
                                    آموزش رایگان
                                </span>
                            </button>
                            <button
                                onClick={() => { setValue(1); setVideos(student_vid) }}
                                className="px-3 mx-1 my-3 rounded bg-gold"
                            >
                                <span className={`${value === 1 ? 'text-gold font-semibold' : 'text-grey font-semibold'}`}>
                                    زبان آموزان
                                </span>
                            </button>
                            <button
                                onClick={() => { setValue(2); setVideos(school_vid) }}
                                className="px-3 mx-1 my-3 rounded bg-gold"
                            >
                                <span className={`${value === 2 ? 'text-gold font-semibold' : 'text-grey font-semibold'}`}>
                                    آموزشگاه
                                </span>
                            </button>
                        </div>
                        <CustomTabPanel value={value} index={0}>
                            <section className="flex gap-10 justify-between flex-wrap h-auto">
                                {videos?.map((video) => (
                                    <div
                                        key={video.id}
                                        className="m-auto rounded-lg bg-zinc-700 w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]"
                                    >
                                        <video
                                            width="100%"
                                            height="100%"
                                            className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                                            loop
                                            controls={[
                                                "PlayPause",
                                                "Seek",
                                                "Time",
                                                "Volume",
                                                "Fullscreen",
                                            ]}
                                            onCanPlayThrough={() => {}}
                                        >
                                            <source src={video.main_video} type="video/mp4" />
                                            <track
                                                width="100%"
                                                height="100%"
                                                className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                                                label="English"
                                                kind="subtitles"
                                                srcLang="en"
                                                src={video.main_video}
                                                default
                                            />
                                        </video>
                                    </div>
                                ))}
                            </section>
                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={1}>
                            <section className="flex gap-10 justify-between flex-wrap h-auto">
                                {videos?.map((video) => (
                                    <div
                                        key={video.id}
                                        className="m-auto rounded-lg bg-zinc-700 w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]"
                                    >
                                        <video
                                            width="100%"
                                            height="100%"
                                            className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                                            loop
                                            controls={[
                                                "PlayPause",
                                                "Seek",
                                                "Time",
                                                "Volume",
                                                "Fullscreen",
                                            ]}
                                            onCanPlayThrough={() => {}}
                                        >
                                            <source src={video.main_video} type="video/mp4" />
                                            <track
                                                width="100%"
                                                height="100%"
                                                className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                                                label="English"
                                                kind="subtitles"
                                                srcLang="en"
                                                src={video.main_video}
                                                default
                                            />
                                        </video>
                                    </div>
                                ))}
                            </section>
                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={2}>
                            <section className="flex gap-10 justify-between flex-wrap h-auto">
                                {videos?.map((video) => (
                                    <div
                                        key={video.id}
                                        className="m-auto rounded-lg bg-[#f8fafc] w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]"
                                    >
                                        <video
                                            width="100%"
                                            height="100%"
                                            className="!h-[21rem] w-full rounded-lg object-fill shadow-md object-cover h-[390px]"
                                            loop
                                            controls={[
                                                "PlayPause",
                                                "Seek",
                                                "Time",
                                                "Volume",
                                                "Fullscreen",
                                            ]}
                                            onCanPlayThrough={() => {}}
                                        >
                                            <source src={video.main_video} type="video/mp4" />
                                            <track
                                                width="100%"
                                                height="100%"
                                                className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                                                label="English"
                                                kind="subtitles"
                                                srcLang="en"
                                                src={video.main_video}
                                                default
                                            />
                                        </video>
                                    </div>
                                ))}
                            </section>
                        </CustomTabPanel>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default VideoPage

export const dynamic = 'force-dynamic'
export const ssr = false