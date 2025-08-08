import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const ViewPaste = () => {
    // const [title, setTitle] = useState();
    // const [value, setValue] = useState();
    const {id} = useParams();
    const allPastes = useSelector((state) => state.paste.pastes)
    const paste = allPastes.filter((p) => p._id === id)[0];
    console.log("Final Phase:",paste);
    
    return (
        <div>
            <div className='flex flex-row gap-7 place-content-between'>
                <input className='p-2 w-[63%] pl-4 rounded-2xl bg-black mt-2 ' type="text" disabled placeholder="Enter Title Here" value={paste.title} onChange={(e) => setTitle(e.target.value)} />
                {/* <button className='p-2 rounded-2xl mt-2 w-[40%]' onClick={createPaste}>
                    {
                        pasteId ? "Update My Paste" : "Create My Paste"
                    }
                </button> */}
            </div>
            <div className='mt-8'>
                <textarea className='rounded-2xl mt-4 min-w-[500px] p-4 bg-black' disabled placeholder="Enter Content Here" value={paste.content} onChange={(e) => setValue(e.target.value)} rows={20}>

                </textarea>
            </div>
        </div>
    )
}

export default ViewPaste