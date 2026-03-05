'use client'
import React, { useState } from 'react';
import { Swiper as SwiperObject } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode, Navigation, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import './styles.css';
import type { Product } from '@/src/interfaces/product-interfaces';
import { ProductImage } from '../product/image/ProductImage';

interface Props {
    images: Product['images'];
    title: Product['title']
}

export default function CarousselProducts({ images, title }: Props) {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperObject>();

    return (
        <>
            <Swiper
                style={{
                    '--swiper-navigation-color': '#fff',
                    '--swiper-pagination-color': '#fff',
                } as React.CSSProperties}
                spaceBetween={10}
                navigation={true}
                autoplay={{delay: 3000}}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null  }}
                modules={[FreeMode, Navigation, Thumbs, Autoplay]}
                className="mySwiper2"
            >
                { 
                    images && images.map((image)=> (
                        <SwiperSlide key={image}>
                            <ProductImage
                                src={image}
                                alt={title}
                                width={1024}
                                height={800}
                                className='rounded-xl object-fill'
                            />
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="mySwiper"
            > 
                { 
                    images && images.map((image)=> (
                        <SwiperSlide key={image}>
                            <ProductImage 
                                src={image}
                                alt={title}
                                width={300}
                                height={300}
                            />
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </>
    );
}
