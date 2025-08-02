'use client'; // Required only if this is a Client Component

import React from 'react';

export default function Page({ params }) {
  const { handle } = React.use(params);

  return (
    <div className="flex min-h-screen bg-purple-400 justify-center items-center">
      <div className='photo flex justify-center flex-col items-start'>
        <img src='https://avatars.githubusercontent.com/u/11613311?v=4' alt='' className='rounded-full w-25'/>
        <span className='font-bold'>@{"Hitesh sir"}</span>
        <div className='links'>
          {
             
          }
        </div>
      </div>
    </div>
  );
}
