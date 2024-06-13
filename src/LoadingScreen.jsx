import React, { useEffect } from "react";
// import { createUseStyles } from "react-jss";

function LoadingScreen({ show }) {
  const [showLoading, setShowLoading] = React.useState(show);
  useEffect(() => {
    setShowLoading(show);
  }, [show]);

  // const useStyle = createUseStyles({
  //   center: {
  //     display: "block",
  //     width: "100%",
  //     height: "100%",
  //     position: "absolute",
  //     top: "50%",
  //     right: 0,
  //     transform: "translateY(-50%)",
  //     opacity: "90%",
  //     overflowY: "hidden",
  //     backgroundColor: "white",
  //     zIndex: "10000",
  //   },
  //   spinnerWrapper: {
  //     display: "block",
  //     position: "relative",
  //     width: "100%",
  //     minHeight: "100px",
  //     height: "100px",
  //     top: "40%",
  //   },
  //   spinner: {
  //     display: "block",
  //     height: "32px",
  //     width: "32px",
  //     border: "10px solid #2645c3",
  //     margin: "20px auto",
  //     borderRadius: "50px",
  //     animation: "animation 1.8s infinite",
  //   },
  // });

  return (
    <div
      className='screen'
      style={{ display: showLoading ? "block" : "none" }}
    >
      <div className='center'>
        <div className='spinnerWrapper'>
          <div className='spinner'></div>
        </div>
      </div>
    </div>
  );
}



export default LoadingScreen;
