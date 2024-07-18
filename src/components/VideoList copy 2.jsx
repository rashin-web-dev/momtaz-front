
import React, {useEffect, useState} from 'react';

import { useLocation } from 'react-router-dom';

function VideoList() {
    const location = useLocation();
    const [videos, setVideos] = useState(location.state?.videos || []);

    useEffect(() => {
        setVideos(location.state?.videos || []);
    }, [location.state]);

    return (
        <div dir='rtl' className='max-w-[80%] m-auto pt-[10rem]'>
            <section className='flex gap-10 justify-between flex-wrap h-auto'>
                {videos.map((video) => (
                    <div key={video.id} className='m-auto rounded-lg bg-zinc-700 w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]'>
                        <video  crossOrigin="anonymous"  width='200' height='300' className="h-full w-full rounded-lg object-fill shadow-md" controls>
                            <source src={video?.main_video} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                ))}
            </section>
        </div>
    );
}

export default VideoList;



