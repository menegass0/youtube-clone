import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import FilterCategory from './components/FilterCategory'
import Content from './components/Content'

function App() {

  const [isSideBarOpen, setIsSideBarOpen] = useState(true)

  return (
    <div className="">

        <div>
          <div className="flex flex-col">
            <Header isOpen={isSideBarOpen} setOpen={setIsSideBarOpen}></Header>

            <div className="flex justify-between">
              {isSideBarOpen && <div className="">
                <Sidebar></Sidebar>
              </div>}

              <div className={`flex flex-col ${isSideBarOpen ? 'w-[calc(100%-250px)]' : 'w-full'} `}>
                <FilterCategory />

                <div className="p-6 h-full bg-[#121212]">
                  <Content />
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default App
