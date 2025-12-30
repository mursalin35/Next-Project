import React from 'react';

const Title = ({children}) => {
    return (
        <div className='bg-linear-60 from-sky-300 to-sky-100 p-3 rounded-md'>
            <h2 className='text-4xl font-bold'>{children}</h2>
        </div>
    );
};

export default Title;