import React from 'react';
import "./loading.css"

function Loading() {
    return (
        <div className='h-screen bg-gold w-full flex flex-col items-center '>
            <div 
                className=' loader  z-[99] w-44 h-44 m-auto'>

            </div>
        </div>
    );
}

export default Loading;