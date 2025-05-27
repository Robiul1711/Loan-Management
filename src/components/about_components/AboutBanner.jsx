import React from 'react'
import Title from '../common/Title'
import aboutBanner from '../../assets/images/aboutBanner.png' // Assuming you have an image for the banner
const AboutBanner = () => {
  return (
    <div className='flex w-full items-center justify-between gap-20 section-padding-x '>
 <div className='w-[60%] flex flex-col items-start  gap-4'>
<p className='text-Primary px-5 py-2.5 rounded-full border flex items-start'>Our story</p>
<Title level='title56' className="max-w-[660px] w-full">
  Discover the Journey of Our Brand</Title>
  <Title level='title18' className="text-[#7E7E7E] max-w-[798px] w-full">We started with a simple mission — to offer fast, fair, and transparent loans to everyday people. Built on the belief that financial help should be accessible and honest, our journey began with the goal of supporting communities through life’s unexpected moments. Every loan we offer is backed by our promise of no interest, clear fees, and a commitment to helping you grow — not hold you back.</Title>
 <button className='bg-Secondary text-white px-10 py-2.5 rounded-full'>Check your rate</button>
 </div>
 <div className='w-[40%]'>
    <img src={aboutBanner} alt="" />
 </div>
    </div>
  )
}

export default AboutBanner
