import React from 'react'

import { IoMenuSharp } from "react-icons/io5";

import { CiSearch } from 'react-icons/ci';
import { IoMdMic } from 'react-icons/io';
import { RiVideoUploadLine } from 'react-icons/ri';
import { BsFillGrid3X3GapFill } from 'react-icons/bs';
import { FaBell } from 'react-icons/fa';

const Header = ({isOpen, setOpen}) => {

    const toggleSidebar = () => {
        setOpen(!isOpen)
    }

    return (
        <div className="w-full sticky top-0 left-0 z-50">
            <div className='flex items-center justify-between gap-10 bg-[#121212] h-[50px] w-full px-6'>
                <div className="flex items-center gap-8">
                    <button onClick={toggleSidebar} className='text-2x1 font-bold text-white font-roboto cursor-pointer'>
                        <IoMenuSharp  size={'1.5rem'}/>
                    </button>
                    <img className='max-w-[89px] w-full h-[20px] object-cover cursor-pointer' src="logo.png" alt="" />
                </div>

                <div className="max-w-[578px] w-full h-[40px] flex items-center">
                    <div className="w-full h-full flex items-center">
                        <input className='max-w-[478px] w-full h-full 
                            border-[#323232] border-2 rouded[2px] pl-3 outline-0 placeholder-white text-white text-lg font-roboto' 
                            type="text" placeholder='Search' name="" id="" />
                        <button type="submit" 
                            className='w-[56px] h-full bg-[#323232] 
                                text-white font-bold cursor-pointer flex items-center justify-center'>
                            <CiSearch color='white' size={'1.5rem'} />
                        </button>

                        <button type="submit" 
                            className='w-[56px] h-full bg-[#121212] 
                                text-white font-bold cursor-pointer flex items-center justify-center'>
                            <IoMdMic color='white' size={'1.5rem'} />
                        </button>
                    </div>
                </div>


                <div className="flex items-center gap-8">
                    <button className='text-white font-bold cursor-pointer'>
                        <RiVideoUploadLine size={'1.5rem'} />
                    </button>

                    <button className='text-white font-bold cursor-pointer'>
                        <BsFillGrid3X3GapFill size={'1.5rem'} />
                    </button>

                    <button className='text-white font-bold cursor-pointer'>
                        <FaBell size={'1.5rem'} />
                    </button>

                    <button className='w-[40px] h-[40px] cursor-pointer'>
                        <img className='w-[30px] h-[30px] object-cover rounded-full' src="/channel.jpeg" alt="channel" />
                    </button>
                </div>
            </div>
        </div>
        
    )
}

export default Header