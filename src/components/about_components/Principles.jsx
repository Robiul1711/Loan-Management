import React from 'react'
import Title from '../common/Title'
import principleLogo from '../../assets/images/pincipalLogo.png'

const Data = [
  {
    id: 1,
    img: principleLogo,
    title: 'Use Our Loan Calculator',
    text: 'Choose between a $50 or $100 loan. Instantly see your fees, repayment schedule, and payment options.',
  },
    {
        id: 2,
        img: principleLogo,
        title: 'Apply Online',
        text: 'Fill out a modern, secure application with your basic info, income verification, and ID.',
    },
    {
        id: 3,
        img: principleLogo,
        title: 'Choose Repayment Terms',
        text: 'Select weekly or biweekly repayment. You have up to 3 pay cycles to repay in full. ',
    },
    {
        id: 4,
        img: principleLogo,
        title: 'Get Approved & Funded ',
        text: 'If approved, funds are sent quickly via your chosen method (ACH, instant transfer, etc.',
    },
    {
        id: 5,
        img: principleLogo,
        title: 'Track Your Loan',
        text: 'Log into your portal to view loan status, payment due dates, and access your RipeCredit Tracker.',
    },

]
const Principles = () => {
  return (
    <div className='py-28 section-padding-x'>
      <div className='flex flex-col items-center gap-4'>
        <p className='text-Primary px-5 py-2.5 rounded-full border '>How it works</p>
        <Title level='title56' className=" w-full text-center">
          The Principles That Guide Us</Title>
          <Title level='title18' className="text-[#7E7E7E] max-w-[850px] w-full text-center">At RipeTwig, we’ve made it simple to get the support you need — no hidden terms, no complicated processes. We never charge interest. You only pay a transparent fee.</Title>
      </div>
<div className='flex flex-wrap justify-center gap-6 mt-10'>
    {
        Data.map((item) => (
            <div key={item.id} className='p-6 bg-[#F0F6EE] rounded-2xl flex flex-col items-center justify-center gap-4 '>
<img src={item.img} alt="" className='size-18 p-4 border rounded-full bg-white' />
<Title level='title24' className='text-center'>{item.title}</Title>
<Title level='title18' className='text-center text-[#7E7E7E] max-w-[448px]'>{item.text}</Title>
      </div>
        ))
    }
</div>

    </div>
  )
}

export default Principles
