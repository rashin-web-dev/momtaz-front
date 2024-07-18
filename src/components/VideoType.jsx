import React from 'react';

function VideoType({video}) {
    return (
        <div>
            <video  crossOrigin="anonymous"  width='200' height='300' className="h-full w-full rounded-lg object-cover shadow-md" controls>
                    <source src={video?.main_video} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
        </div>
    );
}

export default VideoType;