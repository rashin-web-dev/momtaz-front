
const VideoPlayer = () => {
    const videoLink = 'http://media.momtaz-academy.ir/gallery/advertising/add2.mp4';


    return (
        <div className="video-player-wrapper object-fill">

            <video width='400' height='400' className="h-full w-full rounded-lg object-fill shadow-md" controls>
                    <source src={videoLink} type="video/mp4" />
                    Your browser does not support the video tag.
            </video>
        </div>
    );
};
export default VideoPlayer;