import React from "react";
import { DefaultPlayer as Video } from "react-html5video";
import "react-html5video/dist/styles.css";
function IndexVideo({data}) {

    return (
      <div>
        <section className="flex gap-10 justify-between flex-wrap">
          {data &&
            data?.slice(0, 4).map((video, index) => (
              <div
                // style={{ opacity: isVideoLoaded ? 1 : 0 }}
                key={index}
                className=" m-auto rounded-lg bg-zinc-700 w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]"
              >
               
                <Video
                  width="100%"
                  height="100%"
                  className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                  // autoPlay
                  loop
                  // muted
                  controls={[
                    "PlayPause",
                    "Seek",
                    "Time",
                    "Volume",
                    // "Fullscreen",
                  ]}
                  // poster="http://sourceposter.jpg"
                  onCanPlayThrough={() => {
                    // Do stuff
                  }}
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
                </Video>
              </div>
            ))}
        </section>
      </div>
    );
}

export default IndexVideo;