import React from 'react'
import aboutLeft from '../../assets/images/aboutLeft.png'
import aboutRight from '../../assets/images/aboutRight.png'
import Title from '../common/Title'
const HeroAbout = () => {
  return (
    <section className='bg-[#F0F6EE] py-28 section-padding-x'>
    <div className=' flex w-full items-center justify-between gap-20 '>
      <div className='w-1/2 flex items-center justify-center'>
      <img src={aboutLeft} alt="" />
      </div>
      <div className='w-1/2 flex flex-col items-start gap-4'>
      <p className='text-Primary px-5 py-2.5 rounded-full border flex items-start'>Our Vision</p>
      <Title level='title56' className=" w-full">
      A New Standard for Lending</Title>
        <Title level='title18' className="text-[#7E7E7E]  w-full">We envision a future where short-term loans are built on clarity, compassion, and empowerment — not confusion and hidden costs. Our goal is to redefine lending by removing interest, ensuring fee transparency, and rewarding responsible borrowers. Through innovative tools like our Ripetwig-to-Ripetree loyalty tracker and flexible repayment options, we’re creating a system that supports financial growth and trust.</Title></div>
    </div>
    <div className=' flex w-full items-center justify-between gap-20 mt-20'>
     
      <div className='w-1/2 flex flex-col items-start gap-4'>
      <p className='text-Primary px-5 py-2.5 rounded-full border flex items-start'>Our mission</p>
      <Title level='title56' className=" w-full">
     Lending with Purpose, Built
on Trust</Title>
        <Title level='title18' className="text-[#7E7E7E]  w-full">At RipeTwig, our mission is to provide transparent, interest-free loans to those who have been overlooked or denied by traditional lenders. We exist to support working individuals who need small financial assistance for everyday life, offering fair solutions without judgment. Rejecting the predatory practices of high interest and profit-driven systems, we offer small, fair loans to those in need, ensuring that our clients are never just numbers. We believe in treating every customer with understanding, respect, and a commitment to their financial well-being.</Title></div>
         <div className='w-1/2 flex items-center justify-center'>
      <img src={aboutRight} alt="" />
      </div>
    </div>

    </section>
  )
}

export default HeroAbout
