import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import image1 from '../../../public/images/slide_1.webp'
import image2 from '../../../public/images/slide_2.webp'
import image3 from '../../../public/images/slide_3.webp'
import image4 from '../../../public/images/slide_4.webp'
import image5 from '../../../public/images/slide_5.webp'
import image6 from '../../../public/images/slide_6.webp'
import image7 from '../../../public/images/slide_7.webp'
import image8 from '../../../public/images/slide_8.webp'
import image9 from '../../../public/images/slide_9.webp'
import image10 from '../../../public/images/slide_10.webp'
import image11 from '../../../public/images/slide_11.webp'

import './styles.css';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

export default function Slider() {
  return (
    <>
      <Swiper
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
            <img src={image1} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image2} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image3} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image4} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image5} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image6} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image7} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image8} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image9} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image10} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={image11} alt="" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}
