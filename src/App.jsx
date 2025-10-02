import { useState, useCallback, useMemo, memo, useEffect } from 'react';

// Individual Todo Item
export const TodoItem = memo(function ({ todo, index, onDelete }) {
   console.log('Rendering Todo:', todo);
   return (
      <li className='flex justify-between items-center bg-gray-800 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition'>
         <span>{todo}</span>
         <button
            onClick={() => onDelete(index)}
            className='bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-md transition'
         >
            ❌
         </button>
      </li>
   );
});

export default function App() {
   const [todo, setTodo] = useState(() => {
      return JSON.parse(localStorage.getItem('todos') || '[]');
   });
   const [input, setInput] = useState('');

   useEffect(() => {
      localStorage.setItem('todos', JSON.stringify(todo));
   }, [todo]);

   function handleAdd() {
      if (!input.trim()) return;
      setTodo((prev) => [...prev, input]);
      setInput('');
   }

   function handleKeyDown(e) {
      if (e.key === 'Enter') {
         handleAdd();
      }
   }

   const handleDelete = useCallback((index) => {
      setTodo((prev) => prev.filter((_, i) => i !== index));
   }, []);

   const totalCharacters = useMemo(() => {
      console.log('Recalculating stats...');
      return todo.reduce((sum, t) => sum + t.length, 0);
   }, [todo]);

   return (
      <div className='h-screen w-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden'>
         {/* Animated background */}
         <div className='absolute inset-0 -z-10 animate-pulse bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-black to-gray-900'></div>

         <div className='bg-gray-900/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 w-[90%] max-w-lg text-center text-white'>
            <h1 className='text-3xl font-bold mb-6 text-indigo-400'>
               Todo App
            </h1>

            <div className='flex gap-2 mb-6'>
               <input
                  onKeyDown={(e) => handleKeyDown(e)}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Add todo...'
                  className='flex-1 px-4 py-2 rounded-lg border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
               />
               <button
                  onClick={handleAdd}
                  className='px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg shadow-md transition'
               >
                  Add
               </button>
            </div>

            <h2 className='text-xl font-semibold mb-3'>Todos:</h2>
            <ul className='space-y-3'>
               {todo.map((t, i) => (
                  <TodoItem
                     key={i}
                     index={i}
                     todo={t}
                     onDelete={handleDelete}
                  />
               ))}
            </ul>

            <div className='mt-6 text-gray-300'>
               <h2 className='text-lg font-medium'>📊 Stats</h2>
               <p>
                  Total characters in all todos:{' '}
                  <span className='font-bold text-indigo-400'>
                     {totalCharacters}
                  </span>
               </p>
            </div>
         </div>
      </div>
   );
}
