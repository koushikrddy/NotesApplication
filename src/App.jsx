import React, { useState } from 'react'

const App = () => {
  
  const[title , settitle]=useState('')
  const[details, setdetails]=useState(' ');

  const[Task,setTask]=useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    
    const copyTask = [...Task];
    copyTask.push({title,details})
    setTask(copyTask)
    
    
    

    settitle(' ');
    setdetails('');
  }

  const deleteNote= (idx)=>{
    // console.log("Note deleted");
    const copyTask = [...Task];
    copyTask.splice(idx,1)
    setTask(copyTask);
    
    
  }


  return (
    <div className='h-screen lg:flex bg-black text-white p-10  ' >
      
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2  p-10  justify-between items-start flex-col  ' >
      <h1 className='text-3xl font-bold'>Add Notes</h1>

      {/* First_input */}
        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 w-full font-medium py-2 border-2 outline-none rounded '
          value={title}
          onChange={(e)=>{
            settitle(e.target.value)
            
          }}
        />

        {/* Detail input */}
        <textarea
          type="text"
          className='px-5 flex-row font-medium w-full h-32 py-2 border-2 outline-none rounded '
          placeholder='Write Details'
          value={details}
          onChange={(e)=>{
          setdetails(e.target.value);
            
          }}
        />
        <button 
        className='bg-white font-medium active:scale-95  w-full outline-none text-black px-5 py-2 rounded'>
          Add Notes </button>


        {/* <img className='h-80 rotate-y-180' src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" /> */}
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10 '>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
          {Task.map(function(elem,idx){
            return <div key={idx} className='p-4 h-52 w-40 rounded-2xl text-black bg-white '>

              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-2 leading-tight font-medium'>{elem.details}</p>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
            
          })}
          
        
        </div>
      </div>
    </div>
  )
}

export default App


