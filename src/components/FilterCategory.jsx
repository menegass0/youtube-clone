import { useState } from 'react'

const categories = [
    'All',
    'cooking', 
    'UX', 
    'Web Development',
    'Tech',
    'Computer Science',
    'Software Engineering',
    'iPhone',
    'Tour',
    'Case study',
]

function FilterCategory() {
    const [activeCategory, setActiveCategory] = useState(0)

    const handleCategoryClick = (index) => {
        setActiveCategory(index)
    }

    return (
        <div className='w-full px-6 py-1.5 overflow-x-auto
            scrollbar-none bg-[#121212] flex items-center gap-4'>
            {
                categories?.map((category, index) => (
                    <button onClick={() => {handleCategoryClick(index)}} className={`px-4 py-2 cursor-pointer rounded-2xl text-base font-roboto 
                        capitalize ${activeCategory === index ? 'bg-white text-black font-semibold' 
                            : 'text-white bg-[#383838]'}`}>
                        {category}
                    </button>
                ))
            }
        </div>
    )
}

export default FilterCategory