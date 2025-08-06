

import React, { useState } from "react";

function JoinAsTourGuide() {
  const [title, setTitle] = useState("");
  const [reason, setReason] = useState("");
  const [cvLink, setCvLink] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Here  add form validation and/or send data to backend...

    // Show success modal
    setShowModal(true);

    // Reset form if needed
    setTitle("");
    setReason("");
    setCvLink("");
  };

  return (
       <div className=" p-12">
            {/* <h1 className="text-orange-500 text-5xl">Join as Tour Guide</h1> */}
            <h1 className="text-cyan-400 text-5xl">Join as Tour Guide</h1>

    {/* <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" , background:"  	" , border:"solid" }}> */}

    <div className="p-6 max-w-xl mx-auto space-y-4 bg-gray-50 border-rounded">
  
      <form onSubmit={handleSubmit}>
        <label>
          Application Title:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Enter application title"
            style={{ width: "100%", padding: "8px", margin: "8px 0" }}
          />
        </label>

        <label>
          Why do you want to be a Tour Guide?
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            placeholder="Explain your motivation"
            rows={4}
            style={{ width: "100%", padding: "8px", margin: "8px 0" }}
          />
        </label>

        <label>
          CV Link:
          <input
            type="url"
            value={cvLink}
            onChange={(e) => setCvLink(e.target.value)}
            required
            placeholder="Enter your CV URL"
            style={{ width: "100%", padding: "8px", margin: "8px 0" }}
          />
        </label>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Submit Application
        </button>
      </form>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "8px",
              maxWidth: "400px",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Application Submitted!</h3>
            <p>Thank you for applying to be a tour guide. We will review your application and get back to you soon.</p>
            <button
              onClick={() => setShowModal(false)}
              style={{
                marginTop: "20px",
                padding: "8px 16px",
                backgroundColor: "#007BFF",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}

export default JoinAsTourGuide;



//ad29

// import React, { useState } from "react";

// function JoinAsTourGuide() {
//   const [title, setTitle] = useState("");
//   const [reason, setReason] = useState("");
//   const [cvLink, setCvLink] = useState("");
//   const [showModal, setShowModal] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Here  add form validation and/or send data to backend...

//     // Show success modal
//     setShowModal(true);

//     // Reset form if needed
//     setTitle("");
//     setReason("");
//     setCvLink("");
//   };

//   return (
//        <div>
//             <h1 className="text-orange-500 text-5xl">Join as Tour Guide</h1>

//     <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" , background:"  	" , border:"solid" }}>
  
//       <form onSubmit={handleSubmit}>
//         <label>
//           Application Title:
//           <input
//             type="text"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//             placeholder="Enter application title"
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <label>
//           Why do you want to be a Tour Guide?
//           <textarea
//             value={reason}
//             onChange={(e) => setReason(e.target.value)}
//             required
//             placeholder="Explain your motivation"
//             rows={4}
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <label>
//           CV Link:
//           <input
//             type="url"
//             value={cvLink}
//             onChange={(e) => setCvLink(e.target.value)}
//             required
//             placeholder="Enter your CV URL"
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <button
//           type="submit"
//           style={{
//             padding: "10px 20px",
//             backgroundColor: "#007BFF",
//             color: "white",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           Submit Application
//         </button>
//       </form>

//       {/* Modal */}
//       {showModal && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100vw",
//             height: "100vh",
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             style={{
//               backgroundColor: "white",
//               padding: "30px",
//               borderRadius: "8px",
//               maxWidth: "400px",
//               textAlign: "center",
//             }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3>Application Submitted!</h3>
//             <p>Thank you for applying to be a tour guide. We will review your application and get back to you soon.</p>
//             <button
//               onClick={() => setShowModal(false)}
//               style={{
//                 marginTop: "20px",
//                 padding: "8px 16px",
//                 backgroundColor: "#007BFF",
//                 color: "white",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//     </div>
//   );
// }

// export default JoinAsTourGuide;



//level1

// import React, { useState } from "react";

// function JoinAsTourGuide() {
//   const [title, setTitle] = useState("");
//   const [reason, setReason] = useState("");
//   const [cvLink, setCvLink] = useState("");
//   const [showModal, setShowModal] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Here you could add form validation and/or send data to backend...

//     // Show success modal
//     setShowModal(true);

//     // Reset form if needed
//     setTitle("");
//     setReason("");
//     setCvLink("");
//   };

//   return (
//     <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" , background:"" }}>
//       <h2 className="text-red-400">Join as Tour Guide</h2>
//       <form onSubmit={handleSubmit}>
//         <label>
//           Application Title:
//           <input
//             type="text"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//             placeholder="Enter application title"
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <label>
//           Why do you want to be a Tour Guide?
//           <textarea
//             value={reason}
//             onChange={(e) => setReason(e.target.value)}
//             required
//             placeholder="Explain your motivation"
//             rows={4}
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <label>
//           CV Link:
//           <input
//             type="url"
//             value={cvLink}
//             onChange={(e) => setCvLink(e.target.value)}
//             required
//             placeholder="Enter your CV URL"
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <button
//           type="submit"
//           style={{
//             padding: "10px 20px",
//             backgroundColor: "#007BFF",
//             color: "white",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           Submit Application
//         </button>
//       </form>

//       {/* Modal */}
//       {showModal && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100vw",
//             height: "100vh",
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             style={{
//               backgroundColor: "white",
//               padding: "30px",
//               borderRadius: "8px",
//               maxWidth: "400px",
//               textAlign: "center",
//             }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3>Application Submitted!</h3>
//             <p>Thank you for applying to be a tour guide. We will review your application and get back to you soon.</p>
//             <button
//               onClick={() => setShowModal(false)}
//               style={{
//                 marginTop: "20px",
//                 padding: "8px 16px",
//                 backgroundColor: "#007BFF",
//                 color: "white",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default JoinAsTourGuide;



//double thik
// import React, { useState } from "react";

// function JoinAsTourGuide() {
//   const [title, setTitle] = useState("");
//   const [reason, setReason] = useState("");
//   const [cvLink, setCvLink] = useState("");
//   const [showModal, setShowModal] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Here you could add form validation and/or send data to backend...

//     // Show success modal
//     setShowModal(true);

//     // Reset form if needed
//     setTitle("");
//     setReason("");
//     setCvLink("");
//   };

//   return (
//     <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" }}>
//       <h2 className="text-red-400">Join as Tour Guide</h2>
//       <form onSubmit={handleSubmit}>
//         <label>
//           Application Title:
//           <input
//             type="text"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//             placeholder="Enter application title"
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <label>
//           Why do you want to be a Tour Guide?
//           <textarea
//             value={reason}
//             onChange={(e) => setReason(e.target.value)}
//             required
//             placeholder="Explain your motivation"
//             rows={4}
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <label>
//           CV Link:
//           <input
//             type="url"
//             value={cvLink}
//             onChange={(e) => setCvLink(e.target.value)}
//             required
//             placeholder="Enter your CV URL"
//             style={{ width: "100%", padding: "8px", margin: "8px 0" }}
//           />
//         </label>

//         <button
//           type="submit"
//           style={{
//             padding: "10px 20px",
//             backgroundColor: "#007BFF",
//             color: "white",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           Submit Application
//         </button>
//       </form>

//       {/* Modal */}
//       {showModal && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100vw",
//             height: "100vh",
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             style={{
//               backgroundColor: "white",
//               padding: "30px",
//               borderRadius: "8px",
//               maxWidth: "400px",
//               textAlign: "center",
//             }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3>Application Submitted!</h3>
//             <p>Thank you for applying to be a tour guide. We will review your application and get back to you soon.</p>
//             <button
//               onClick={() => setShowModal(false)}
//               style={{
//                 marginTop: "20px",
//                 padding: "8px 16px",
//                 backgroundColor: "#007BFF",
//                 color: "white",
//                 border: "none",
//                 cursor: "pointer",
//               }}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default JoinAsTourGuide;
