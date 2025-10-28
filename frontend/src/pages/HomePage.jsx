import React, { useEffect } from 'react'
import NavBar from '../components/NavBar'
import axios from 'axios';
import toast from 'react-hot-toast';
import NoteCard from "../components/NoteCard.jsx"
import NoNotes from '../components/NoNotes.jsx';
import api from "../lib/axios.js" 

const HomePage = () => {
  const [notes, setNotes] = React.useState([]);
  const [loading,setLoading] = React.useState(true);

  useEffect(()=>{
    const getNotes = async()=>{
      try {
        const response = await api.get(`/notes`);
        if(!response)return;
        const data = response.data;
        console.log(data);
        setNotes(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data in Homepage:",error);
        toast.error('Failed to load notes');
      }
    }
    getNotes();
  },[]);
  return (
    <div className="min-h-screen text-white">
        <NavBar />

        {notes.length==0 && <NoNotes/>}
        <div className='max-w-7xl max-auto p-4 mt-6'>
          {loading&&<div className='text-center text-primary py-10'>Loading notes...</div>}
          {notes.length>0 && (<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {notes.map((note,index)=>{
                return(
                  <div>
                    <NoteCard key={index} note={note} setNotes={setNotes}/>
                  </div>
                );
            })}
          </div>)}
        </div>
    </div>
  )
}

export default HomePage