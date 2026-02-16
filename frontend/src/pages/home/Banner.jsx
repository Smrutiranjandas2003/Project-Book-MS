// import React from 'react'

// import bannerImg from "../../assets/banner.png"

// const Banner = () => {
//   return (
//     <div className='flex flex-col md:flex-row-reverse py-16 justify-between items-center gap-12'>
//          <div className='md:w-1/2 w-full flex items-center md:justify-end'>
//             <img src={bannerImg} alt="" />
//         </div>
        
//         <div className='md:w-1/2 w-full'>
//             <h1 className='md:text-5xl text-2xl font-medium mb-7'>New Releases This Week</h1>
//             <p className='mb-10'>It's time to update your reading list with some of the latest and greatest releases in the literary world. From heart-pumping thrillers to captivating memoirs, this week's new releases offer something for everyone</p>

//             <button className='btn-primary'>Subscribe</button>
//         </div>

       
//     </div>
//   )
// }

// export default Banner




import React from 'react';
import { motion } from 'framer-motion';
import bannerImg from "../../assets/banner.png";
import { useNavigate } from 'react-router-dom'; // ✅ Added for navigation

const Banner = () => {
  const navigate = useNavigate(); // ✅ Hook to navigate

  return (
    <>
      <div className='relative bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-20 px-6 md:px-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden'>
        <motion.div
          className='md:w-1/2 w-full flex justify-center md:justify-start'
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={bannerImg}
            alt="Banner"
            className='rounded-lg shadow-2xl w-full max-w-sm md:max-w-md'
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        </motion.div>

        <motion.div
          className='md:w-1/2 w-full text-center md:text-left'
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className='text-4xl md:text-6xl font-extrabold leading-tight mb-6'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Discover Something Amazing
          </motion.h1>
          <motion.p
            className='text-lg md:text-xl text-gray-200 mb-8'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Explore new horizons with fresh insights, thrilling adventures, and captivating stories.
            Join us to stay ahead with the latest trends and releases.
          </motion.p>
          <motion.button
            className='bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-6 rounded-lg shadow-lg transition-all duration-300'
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400 }}
            onClick={() => navigate('/topsellers')} // ✅ Navigates to TopSellers
          >
            Get Started
          </motion.button>
        </motion.div>
      </div>

      <div className='relative bg-gradient-to-r from-teal-500 to-blue-600 text-white py-20 px-6 md:px-16 flex flex-col md:flex-row-reverse items-center gap-12 mt-16 overflow-hidden'>
        <motion.div
          className='md:w-1/2 w-full flex justify-center md:justify-end'
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={bannerImg}
            alt="New Experience"
            className='rounded-lg shadow-2xl w-full max-w-sm md:max-w-md'
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        </motion.div>

        <motion.div
          className='md:w-1/2 w-full text-center md:text-left'
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className='text-4xl md:text-6xl font-extrabold leading-tight mb-6'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Step Into A New World
          </motion.h1>
          <motion.p
            className='text-lg md:text-xl text-gray-200 mb-8'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Unlock hidden gems, discover thrilling experiences, and immerse yourself in unforgettable adventures.
            Your next journey starts here.
          </motion.p>
          <motion.button
            className='bg-pink-400 hover:bg-pink-500 text-gray-900 font-semibold py-3 px-6 rounded-lg shadow-lg transition-all duration-300'
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400 }}
            onClick={() => navigate('/Recommened')} // ✅ Navigates to TopSellers

          >
            Explore Now
          </motion.button>
        </motion.div>
      </div>
    </>
  );
};

export default Banner;
