import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Paste = () => {
    const pastes = useSelector((state) => state.paste.pastes);
    const [searchTerm, setSearchTerm] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const filteredData = pastes.filter(
        (paste) => paste.title.toLowerCase().includes
            (searchTerm.toLowerCase())
    )

    function handleDelete(pasteId) {
        dispatch(removeFromPaste(pasteId))
    }

    function handleView (paste) {
        navigate(`/paste/${paste?._id}`)
    }

    function handleEdit (paste) {
        navigate(`/?pasteId=${paste?._id}`)
    }
    return (
        <div>
            <input type='search'
                placeholder='Search Here'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='p-2 rounded-2xl min-w-[600px] mt-5 bg-black'
            />
            <div className='flex flex-col gap-5 mt-5'>
                {
                    filteredData.length > 0 && filteredData.map(
                        (paste) => {
                            return (
                                <div className='border' key={paste?._id}>
                                    <div>
                                        {paste.title}
                                    </div>
                                    <div>
                                        {paste.content}
                                    </div>
                                    <div className='flex flex-row gap-4 place-content-evenly'>
                                        <button onClick={() => handleEdit(paste)}>
                                            Edit
                                        </button>
                                        <button onClick={() => handleView(paste)}>
                                            View
                                        </button>
                                        <button onClick={() => handleDelete(paste?._id)}>
                                            Delete
                                        </button>
                                        <button onClick={() => {
                                            navigator.clipboard.writeText(paste?.content)
                                            toast.success("Copied to clipboard")
                                        }}>
                                            Copy
                                        </button>
                                        <button>
                                            Share
                                        </button>
                                    </div>
                                    <div>
                                        {paste.createdAt}
                                    </div>
                                </div>
                            )
                        }
                    )
                }
            </div>
        </div>
    )
}

export default Paste