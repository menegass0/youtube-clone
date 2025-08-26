import channels from '../data/channels.json'
import videos from '../data/videos.json'

const Content = () => {

    const transformDate = (date) => {
        const currentDate = new Date();
        const pastDate = new Date(date);
        const diffMs = currentDate - pastDate;

        const minute = 1000 * 60;
        const hour = minute * 60;
        const day = hour * 24;
        const month = day * 30;
        const year = day * 365;

        if (diffMs < minute) {
            return 'just now';
        } else if (diffMs < hour) {
            const mins = Math.floor(diffMs / minute);
            return `${mins} minute${mins > 1 ? 's' : ''} ago`;
        } else if (diffMs < day) {
            const hours = Math.floor(diffMs / hour);
            return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        } else if (diffMs < month) {
            const days = Math.floor(diffMs / day);
            return `${days} day${days > 1 ? 's' : ''} ago`;
        } else if (diffMs < year) {
            const months = Math.floor(diffMs / month);
            return `${months} month${months > 1 ? 's' : ''} ago`;
        } else {
            const years = Math.floor(diffMs / year);
            return `${years} year${years > 1 ? 's' : ''} ago`;
        }
    }

    const formatViews = (views) => {
        if (views >= 1_000_000_000) {
            return (views / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
        } else if (views >= 1_000_000) {
            return (views / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
        } else if (views >= 1_000) {
            return (views / 1_000).toFixed(0).replace(/\.0$/, '') + 'K';
        }
        return views.toString();
    }

    return (
        <div>
            <div className="grid grid-cols-4 gap-x-4 gap-y-8">
                {
                    videos?.map((video, index) => {
                        const channel = channels.find(channel => channel.id === video.channel)
                        return (
                            <div key={index} className="flex flex-col gap-3 cursor-pointer">
                                <img className='w-full h-[200px] object-cover rounded-lg' src={video.image} alt={video.title} />
                                <div className="flex items-start gap-2">
                                    <img className='w-[40px] h-[40px] rounded-full object-cover' src={channel.image} alt={channel.name} />
                                    <div className="flex flex-col">
                                        <h3 className='text-white font-roboto font-medium'>
                                            {video.title}
                                        </h3>
                                        <p className='text-sm cursor-pointer text-gray-400'>{channel.name}</p>
                                        <div className="">
                                            <p className='text-sm text-gray-400'>{`${formatViews(video.views)} views • ${transformDate(video.released)}`}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Content