// import React, { useEffect, useRef } from 'react'

// export const UnctrolledForm = () => {
 
//     const nameref=useRef()
    
  

//     const handlesubmit = (e) => {
//         e.preventDefault();
//         alert(`hloo ${nameref.current.value}`);
//     }

//   return (
//     <div>
//         <h1>Uncontrolled task</h1>
//         <form action="" onSubmit={handlesubmit} >
//             <input type="text" name="" id="" ref={nameref} placeholder='enter name' />
//             <input type="mail"   placeholder='enter emial' />
//             <button type='submit'> submit</button>
//         </form>
//     </div>
//   )
// }



import React, { useRef } from 'react'
import './UnctrolledForm.css'

export const UnctrolledForm = () => {
    const nameref = useRef()

    const handlesubmit = (e) => {
        e.preventDefault();
        alert(`hloo ${nameref.current.value}`);
    }

    return (
        <div className="form-container">
            <h1>Uncontrolled Task</h1>
            <form onSubmit={handlesubmit}>
                <input type="text" ref={nameref} placeholder='Enter name' />
                <input type="email" placeholder='Enter email' />
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}
