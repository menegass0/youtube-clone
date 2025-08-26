import React from 'react'

import channels from '../data/channels.json'

import { BiLike } from 'react-icons/bi'
import { IoMdHome } from 'react-icons/io'
import { LuHistory } from 'react-icons/lu'
import { MdOutlineExplore, MdOutlinePlaylistPlay, MdOutlineSubscriptions, MdVideoLibrary, MdWatchLater } from 'react-icons/md'
import { SiYoutubeshorts } from 'react-icons/si'

const MenuItem = ({icon, text}) => {
    return (
        <button className={`flex items-center w-full rounded-[10px] pl-2 pr-10 py-2 gap-4 
            cursor-pointer hover:bg-[#323232] ${text === 'Home' ? 'bg-[#323232]' : ''}`}>
            <div className="text-white">{icon}</div>
            <h4 className='text-md text-white font-roboto capitalize font-semibold'>{text}</h4>
        </button>
    )
}

const Subscriptions = ({image, channel}) => {
    return (
        <button className={`flex items-center w-full rounded-[10px] pl-2 pr-10 py-2 gap-4 
            cursor-pointer hover:bg-[#323232]`}>
            <img className='w-[30px] h-[30px] rounded-full object-cover' src={image} alt={channel} />
            <h4 className='text-md text-white text-nowrap font-roboto capitalize font-semibold'>{channel}</h4>
        </button>
    )
}
const Sidebar = () => {
  return (
    <div className="sticky top-[51px] left-0">
        <div className='px-4 w-[250px] h-screen bg-[#121212] py-6 border-r-2 border-[#383838] overflow-y-auto'>
            <div className="flex flex-col mb-4 gap-1">
                <MenuItem text={'Home'} icon={<IoMdHome size={'1.5rem'} />}/>
                <MenuItem text={'Explore'} icon={<MdOutlineExplore size={'1.5rem'} />}/>
                <MenuItem text={'Shorts'} icon={<SiYoutubeshorts size={'1.5rem'} />}/>
                <MenuItem text={'Subscriptions'} icon={<MdOutlineSubscriptions size={'1.5rem'} />}/>
            </div>

            <div className="w-full border-t-2 border-[#383838] mb-4"></div>

            <div className="flex flex-col mb-4 gap-1">
                <MenuItem text={'History'} icon={<LuHistory size={'1.5rem'} />}/>
                <MenuItem text={'Playlists'} icon={<MdOutlinePlaylistPlay size={'1.5rem'} />}/>
                <MenuItem text={'Your Videos'} icon={<MdVideoLibrary size={'1.5rem'} />}/>
                <MenuItem text={'watch Later'} icon={<MdWatchLater size={'1.5rem'} />}/>
                <MenuItem text={'Liked Videos'} icon={<BiLike size={'1.5rem'} />}/>
            </div>

            <div className="w-full border-t-2 border-[#383838] mb-4"></div>

            <div className="flex flex-col mb-4 gap-1">
                {channels.map((channel, index) => (
                    <Subscriptions key={index} image={channel.image} channel={channel.name} />
                ))}
            </div>
        </div>
    </div>
  )
}

export default Sidebar