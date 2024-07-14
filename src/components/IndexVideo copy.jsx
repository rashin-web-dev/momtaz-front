import React, { useState } from "react";
// import ReactPlayer from "react-player/youtube";
import ReactPlayer from "react-player/lazy";
function IndexVideo({data}) {
     const [isVideoLoaded, setIsVideoLoaded] = useState(false);
     const onLoadedData = () => {
       setIsVideoLoaded(true);
     };
    return (
      <div>
        <section className="flex gap-10 justify-between flex-wrap">
          {data &&
            data?.slice(0, 4).map((video, index) => (
              <div
                style={{ opacity: isVideoLoaded ? 1 : 0 }}
                key={index}
                className=" m-auto rounded-lg bg-zinc-700 w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]"
              >
                {/* <video
                  width="200"
                  height="300"
                  className="h-full w-full rounded-lg object-fill shadow-md"
                  controls
                >
                  <source src={video.main_video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video> */}
                <ReactPlayer
                  width="100%"
                  height="100%"
                  url={video.main_video}
                  //   playing={true}
                  loop={true}
                  controls={true}
                  onReady={onLoadedData}
                  //   light={true}
                />
              </div>
            ))}
        </section>
      </div>
    );
}

export default IndexVideo;