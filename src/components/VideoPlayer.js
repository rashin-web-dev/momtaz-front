'use client'
// import { DefaultPlayer as Video } from "react-html5video";
// import "react-html5video/dist/styles.css";
const VideoPlayer = () => {
    const videoLink = 'https://media.momtaz-academy.ir/gallery/advertising/add2.mp4';


    return (
        // <div className="video-player-wrapper object-fill">
        //     <video    width='400' height='400' className="h-full w-full rounded-lg object-fill shadow-md" controls>
        //             <source src={videoLink} type="video/mp4" />
        //             Your browser does not support the video tag.
        //     </video>
        // </div>
         <div
          className="video-player-wrapper object-fill shadow-md"
              >
               
                <video
                 width='400' height='400' className="h-full w-full rounded-lg object-fill shadow-md"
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
                  <source src={videoLink} type="video/mp4" />
                  <track
                    width="100%"
                    height="100%"
                    // className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                    label="English"
                    kind="subtitles"
                    srcLang="en"
                    src={videoLink}
                    default
                  />
                </video>
              </div>
    );
};
export default VideoPlayer;