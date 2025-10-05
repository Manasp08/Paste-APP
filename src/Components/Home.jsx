import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { addToPastes, updateToPastes } from '../redux/pasteSlice'

const Home = () => {
  const [title, setTitle] = useState('')
  const [value, setValue] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const pasteId = searchParams.get('pasteId')
  const dispatch = useDispatch()
  const allPastes = useSelector((state) => state.paste.pastes)

  function createPaste() {
    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36), // ✅ always use _id
      createdAt: new Date().toISOString(),
    }

    if (pasteId) {
      dispatch(updateToPastes(paste)) // update
    } else {
      dispatch(addToPastes(paste)) // create
    }

    // reset
    setTitle('')
    setValue('')
    setSearchParams({})
  }

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId)
      if (paste) {
        setTitle(paste.title)
        setValue(paste.content)
      }
    }
  }, [pasteId, allPastes]) // ✅ safe dependencies

  return (
    <div className="min-h-screen text-white flex items-center justify-center px-4">
      <div className="w-full max-w-2xl p-6 space-y-4">
        {/* Title Input */}
        <input
          className="w-full p-2 rounded bg-neutral-900 border border-gray-700 focus:outline-none"
          type="text"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Content Area */}
        <textarea
          className="w-full p-2 rounded bg-neutral-900 border border-gray-700 focus:outline-none"
          placeholder="Enter content"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={15}
        ></textarea>

        {/* Button */}
        <div className="flex justify-end">
          <button
            onClick={createPaste}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded"
          >
            {pasteId ? 'Update My Paste' : 'Create My Paste'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
