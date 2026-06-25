import React, { useState, useEffect } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes")
    return savedNotes ? JSON.parse(savedNotes) : [];
  })

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes])



  function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim() || !details.trim()) return

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      details: details.trim(),
    }

    setNotes([newNote, ...notes])
    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...notes];
    copyTask.splice(idx, 1)
    setNotes(copyTask)
  }


  return (
    <div className='min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_32%),linear-gradient(135deg,_#020617_0%,_#111827_45%,_#1e293b_100%)] px-4 py-6 text-slate-100 sm:px-6 lg:px-8'>
      <div className='mx-auto flex max-w-7xl flex-col gap-6'>
        <header className='rounded-[28px] border border-white/10 bg-slate-900/70 px-6 py-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-8'>
          <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
            <div>
              <p className='text-sm font-semibold uppercase tracking-[0.35em] text-sky-300'>Note Studio</p>
              <h1 className='mt-2 text-3xl font-semibold sm:text-4xl'>Capture ideas with calm clarity.</h1>
              <p className='mt-3 max-w-2xl text-sm text-slate-300 sm:text-base'>A refined workspace for quick thoughts, reminders, and creative sparks.</p>
            </div>
            <div className='rounded-2xl border border-sky-400/20 bg-sky-500/10 px-4 py-3 text-sm shadow-lg shadow-sky-500/10'>
              <p className='text-slate-400'>Saved notes</p>
              <p className='text-2xl font-semibold text-white'>{notes.length}</p>
            </div>
          </div>
        </header>

        <div className='grid gap-6 lg:grid-cols-[1.05fr_0.95fr]'>
          <section className='rounded-[28px] border border-white/10 bg-slate-900/70 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6'>
            <div className='mb-5'>
              <h2 className='text-xl font-semibold text-white'>Create a note</h2>
              <p className='mt-1 text-sm text-slate-400'>Write something useful and keep it close at hand.</p>
            </div>

            <form onSubmit={handleSubmit} className='space-y-4'>
              <div>
                <label className='mb-2 block text-sm font-medium text-slate-300'>Title</label>
                <input
                  type='text'
                  placeholder='Enter your note title'
                  className='w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-400'
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className='mb-2 block text-sm font-medium text-slate-300'>Details</label>
                <textarea
                  placeholder='Write your details here'
                  className='h-36 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400'
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <button
                type='submit'
                className='w-full rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:opacity-90'
              >
                Save note
              </button>
            </form>
          </section>

          <section className='rounded-[28px] border border-white/10 bg-slate-900/70 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6'>
            <div className='mb-4 flex items-center justify-between'>
              <div>
                <h2 className='text-xl font-semibold text-white'>Recent notes</h2>
                <p className='mt-1 text-sm text-slate-400'>Everything you save appears here instantly.</p>
              </div>
              <span className='rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300'>Live</span>
            </div>

            <div className='max-h-[500px] space-y-3 overflow-auto pr-1'>
              {notes.length === 0 ? (
                <div className='rounded-2xl border border-dashed border-slate-700 bg-slate-950/50 px-4 py-8 text-center text-sm text-slate-400'>
                  No notes yet. Add your first idea to get started.
                </div>
              ) : (
                notes.map((elem, idx) => (
                  <article key={idx} className='rounded-2xl border border-white/10 bg-white/5 p-4 shadow-sm shadow-slate-950/30'>
                    <div className='flex items-start justify-between gap-3'>
                      <div>
                        <h3 className='font-semibold text-slate-100'>{elem.title}</h3>
                        <p className='mt-2 text-sm leading-6 text-slate-400'>{elem.details}</p>
                      </div>
                      <div className='flex flex-col justify-center gap-3'>
                        <span className='rounded bg-sky-500/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-sky-300'>Note</span>
                        <button onClick={() => {
                          deleteNote(idx)
                        }} className='rounded bg-red-700 px-3 py-1 text-[11px] font-bold  text-white'>Delete</button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default App