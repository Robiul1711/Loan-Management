import React from 'react'
import Title from '../common/Title'
import dummy from '../../assets/images/dummy.png'

const data = [
    {
        title: 'Jenny Wilson',
        degignation: 'Executive Chairman of Mortgage Originations',
        img: dummy,
    },
    {
        title: 'Jenny Wilson',
        degignation: 'Executive Chairman of Mortgage Originations',
        img: dummy,
    },
    {
        title: 'Jenny Wilson',
        degignation: 'Executive Chairman of Mortgage Originations',
        img: dummy,
    },
    {
        title: 'Jenny Wilson',
        degignation: 'Executive Chairman of Mortgage Originations',
        img: dummy,
    },
    {
        title: 'Jenny Wilson',
        degignation: 'Executive Chairman of Mortgage Originations',
        img: dummy,
    },
    {
        title: 'Jenny Wilson',
        degignation: 'Executive Chairman of Mortgage Originations',
        img: dummy,
    },

]

const LetsBuild = () => {
  return (
    <div className=' py-28 section-padding-x'>
         
            <div className='flex flex-col items-center justify-center gap-4'>
                   <p className='text-Primary px-5 py-2.5 rounded-full border flex items-start'>Our Leadership</p>
                    <Title level='title56' className=" w-full text-center">
              Let's build
our future, together</Title>
            </div >
<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10'>
            {
                data.map((item, index) => (
                    <div key={index} className='flex flex-col  mt-10'>
                        <img src={item.img} alt={item.title} className='' />
                        <Title level='title24' className=' mt-4'>{item.title}</Title>
                        <p className='text-[#7E7E7E] '>{item.degignation}</p>
                    </div>
                ))
            }
    
</div>
            
    </div>
  )
}

export default LetsBuild
