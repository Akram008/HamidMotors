import React from 'react'
import { FaAngleDoubleRight } from "react-icons/fa";
import {Swiper, SwiperSlide} from 'swiper/react'
import 'swiper/css' 

const productsItems = [
    {
        _id: 0, 
        title: '', 
        image: '', 

    }
]

const Products = () => {
  return (
    <div className='relative w-full h-screen  bg-[url(https://images.unsplash.com/photo-1642351376726-a96985803ee8?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)]'>
        <div className='w-full h-screen flex flex-col absolute top-0 py-20 bg-gray-950'>
            <h1 className='font-bold text-3xl text-center text-gray-200'>Products</h1>
            <p className='text-gray-400 self-center flex items-center gap-2 text-center'>Scroll Right to see our products <FaAngleDoubleRight/></p>
            <div className='p-5'>
                <Swiper
                    spaceBetween={20}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{ delay: 2500 }}
                    className="rounded-xl"
                    >
                    <SwiperSlide>
                        <div className='border-2 border-gray-500 p-3'>
                            <img src="/images/pic1.jpeg" className="w-full h-64 md:h-96 object-cover rounded-lg" />
                            <h1 className='text-white text-2xl font-semibold text-center mt-2'>Kit-Clutch Plate and Pressure Plate</h1>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className='border-1 border-gray-600 p-3'>
                            <img src="/images/pic3.jpg" className="w-full h-64 md:h-96 object-cover rounded-lg" />
                            <h1 className='text-white text-2xl font-semibold text-center mt-2'>Oil Filter</h1>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className='border-1 border-gray-600 p-3'>
                            <img src="/images/pic4.webp" className="w-full h-64 md:h-96 object-cover rounded-lg" />
                            <h1 className='text-white text-2xl font-semibold text-center mt-2'>Clutch Plate</h1>
                        </div>
                    </SwiperSlide>
                    </Swiper>

            </div>
        </div>
    </div>
  )
}

export default Products