import React from 'react'
import {motion} from 'motion/react';
const Card = ({ style, text, image, containerRef }) => {
  return image && !text ? (
    <motion.img
    className='absolute w-15 h-15 p-2 rounded-full ring ring-gray-600/60 bg-white/90 object-contain cursor-grab'
    src={image}
    style={style}
    alt='Technology logo'
    draggable={false}
    drag
    whileHover={{scale:1.05}}
    whileDrag={{ cursor: 'grabbing' }}
    dragConstraints={containerRef}
    dragElastic={1}
    />
  ) : (
    <motion.div
      className='absolute w-48 px-1 py-4 text-xl text-center rounded-full ring ring-gray-700 font-extralight bg-strom cursor-grab'
      style={style}
      drag
      whileHover={{scale:1.05}}
      whileDrag={{ cursor: 'grabbing' }}
      dragConstraints={containerRef}
      dragElastic={1}
    >
      {text}
    </motion.div>
  )
}

export default Card
