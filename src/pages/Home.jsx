import React from 'react'

const Home = () => {
  return (
    <div className='relative w-full h-screen flex flex-col items-center justify-center gap-5 p-5'> 
        <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/HomePage.mp4" type="video/mp4" />
      </video>

      {/* Overlay (optional darker shade) */}
      <div className="absolute inset-0 bg-black/70"></div>
      <div className='h-screen z-10 flex flex-col items-center justify-center gap-8'>
        <h1 className='text-6xl text-center font-bold text-gray-200'>Hamid Motors</h1> 
        <p className='text-sm font-semibold text-center text-gray-400 tracking-wider'>At Hamid Motors, we believe every vehicle deserves reliability, performance, and long-lasting quality. That’s why we provide a wide range of genuine and premium aftermarket car parts for all major car brands. </p>
        <button className='px-4 py-2 rounded-2xl bg-transparent text-white border-1 border-white mt-10'>View More</button>
      </div>
    </div>  
  )
}

export default Home