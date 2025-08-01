import React, { useState } from 'react';

function Search() {
  const dummyData = [
    { id: 1, name: "All" },
    { id: 2, name: "react" },
    { id: 3, name: "react native" },
    { id: 4, name: "angular" },
    { id: 5, name: "ulux" }
  ];

  const [activeindex, setactiveindex] = useState(0);

  return (
    <div className='flex flex-col items-center p-6 space-y-4'>
      <img
        className='h-64 mt-50 w-96 rounded-2xl'
        src="https://www.rockitinteractive.com/wp-content/uploads/Blogging.png"
        alt="Blog"
      />

      <div className='bg-yellow-100 shadow-lg p-2 rounded-xl'>
        <input
          className='border outline-none rounded-xl p-2'
          type="text"
          placeholder='Search'
        />
      </div>

      <ul className='bg-white flex flex-row gap-4 p-4 rounded-xl shadow-md'>
        {dummyData.map((data, index) => (
          <li
            key={data.id}
            className={`cursor-pointer px-3 py-1 rounded-lg ${index === activeindex ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            onClick={() => setactiveindex(index)}
          >
            {data.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Search;
