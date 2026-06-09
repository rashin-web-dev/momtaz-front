'use client'

function Info() {
  return (
    <div
      dir="ltr"
      className=" w-full  text-center text-lg font-bold my-10 flex flex-wrap justify-center lg:justify-between items-center"
    >
      <div id="info" className=" relative top-[-24rem]"></div>
      <div id="info_side" className=" relative top-[-5rem]"></div>

      <div className="lg:w-[40%]">
        {/* <VideoPlayer /> */}
      </div>
      <div className=" mt-10 sm:mt-0 m-auto lg:w-[40%] !text-secondary-900">
        <h2 className=" mb-2 text-2xl mt-4 lg:mt-0">Our Mission</h2>
        <h2 className=" mb-2 text-2xl">Your Progress</h2>
        <div className=" m-auto w-[16rem] sm:w-full">
          <div>
            Momtaz Language Academy is a fully licensed international language institute offering{' '}
            professional, modern, and results-driven programs for students of all ages and backgrounds.
          </div>
          <div className=" mt-2 text-lg flex gap-6 justify-center items-start">
            <div>Experience success. Enjoy the journey.</div>
          </div>
          <div className="">
            <img
              className=" m-auto h-[10rem] w-[10rem] sm:h-[15.5rem] sm:w-[15.5rem] rotate-45  "
              src={`../../media/logo/one.gif`}
              alt="start"
            />
          </div>
          <div>
            <div>
              <div className=" text-[#ff6c00] drop-shadow-lg m-auto  lg:text-lg xl:text-xl">
                <h3 className=" m-auto pt-[0.7rem] text-pretty">
                  Start your exciting language journey with us today
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Info
