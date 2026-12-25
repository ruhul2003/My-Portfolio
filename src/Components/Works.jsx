import React from 'react';
import AnimatedText from '@/Components/AnimatedText';

const Works = () => {
    return (
        <div className='w-9/12 mx-auto mt-10'>
            <AnimatedText
                as="h1"
                text="Some Recent Works"
                className="text-3xl md:text-4xl text-center font-extrabold text-[#C4F000]"
            />
        </div>
    );
};

export default Works;