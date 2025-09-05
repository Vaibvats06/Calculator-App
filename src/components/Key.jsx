import React from 'react'

const Key = ({val,onButtonClick}) => {
    
    
    return (
        <>
            <button className='bg-white text-gray-500 font-bold  rounded p-2 text-2xl '>
                <div onClick={onButtonClick} className='p-2  hover:bg-gray-200 cursor-pointer w-10 border rounded'>{val}</div>
            </button>
        </>
    )
}

export default Key