// import React, { useState } from 'react';

// export const ControlledForm = () => {
//   const [inputdata, setinputdata] = useState({
//     name: "",
//     mail: ""
//   });

//   const handlesubmit = (e) => {
//     e.preventDefault();
//     alert(`Name: ${inputdata.name} and Mail: ${inputdata.mail}`);
//   };

//   return (
//     <div>
//         <h1>Controlle task</h1>
//       <form onSubmit={handlesubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Enter name"
//           value={inputdata.name}
//           onChange={(e) =>
//             setinputdata({ ...inputdata, [e.target.name]: e.target.value })
//           }
//         />
//         <input
//           type="email"
//           name="mail"
//           placeholder="Enter mail"
//           value={inputdata.mail}
//           onChange={(e) =>
//             setinputdata({ ...inputdata, [e.target.name]: e.target.value }) // here we have two input so we use e.target.name like that becose we need to know which iput is triggr or perform 
//           }
//         />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };



import React, { useState } from 'react';
import './ControlledForm.css';

export const ControlledForm = () => {
  const [inputdata, setinputdata] = useState({
    name: "",
    mail: ""
  });

  const handlesubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${inputdata.name} and Mail: ${inputdata.mail}`);
  };

  return (
    <div className="controlled-form-container">
        <h1>Controlled Task</h1>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={inputdata.name}
          onChange={(e) =>
            setinputdata({ ...inputdata, [e.target.name]: e.target.value })
          }
        />
        <input
          type="email"
          name="mail"
          placeholder="Enter mail"
          value={inputdata.mail}
          onChange={(e) =>
            setinputdata({ ...inputdata, [e.target.name]: e.target.value })
          }
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
