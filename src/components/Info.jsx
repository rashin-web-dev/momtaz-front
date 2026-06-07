'use client'
// import VideoPlayer from "./VideoPlayer"

function Info() {
  return (
    <div
      dir="rtl"
      className=" w-full  text-center text-lg font-bold my-10 flex flex-wrap justify-center lg:justify-between items-center"
    >
      <div id="info" className=" relative top-[-24rem]"></div>
      <div id="info_side" className=" relative top-[-5rem]"></div>

      <div className="lg:w-[40%]">
        {/* <VideoPlayer /> */}
      </div>
      <div className=" mt-10 sm:mt-0 m-auto lg:w-[40%] !text-secondary-900">
        <h2 className=" mb-2 text-2xl mt-4 lg:mt-0">هدف ما</h2>
        <h2 className=" mb-2 text-2xl">پیشرفت شما</h2>
        <div className=" m-auto w-[16rem] sm:w-full">
          <div>
            آموزشگاه زبان ممتاز دارای مجوز رسمی زیرنظر آموزش وپرورش با بهره گیری
            از اساتید مجرب و روش های نوین و کاربردی همراه با ارائه کارنامه معتبر
            درپایان هر دوره در دو شعبه کیانشهر وکمپلو اهواز مشغول به کار است.
          </div>
          <div className=" mt-2 text-lg flex gap-6 justify-center items-start">
            <div>موفقیت را با ما تجربه کنیدو لذت ببرید.</div>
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
                  بیا این سفر هیجان انگیز یادگیری زبان را با هم شروع کنیم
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
