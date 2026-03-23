import { useState, useRef } from "react";
import type{ FormEvent } from "react";


interface FeedbackData {
  name: string;
  email: string;
  feedback: string;
}


function EventFeedback() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const feedbackRef = useRef<HTMLTextAreaElement>(null);
  const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);


  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();


    if (nameRef.current && emailRef.current && feedbackRef.current) {
      const data: FeedbackData = {
        name: nameRef.current.value,
        email: emailRef.current.value,
        feedback: feedbackRef.current.value,
      };


      setSubmittedData(data);


      console.log("Uncontrolled Form Data:", data);
    }
  };


  return (
    <>
      <h2>Uncontrolled Form</h2>


      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input type="text" ref={nameRef} />
        </div>


        <br />


        <div>
          <label>Email:</label><br />
          <input type="text" ref={emailRef} />
        </div>


        <br />


        <div>
          <label>Feedback:</label><br />
          <textarea ref={feedbackRef} />
        </div>


        <br />


        <button type="submit">Submit Uncontrolled Form</button>
      </form>


   
      {submittedData && (
        <div style={{ marginTop: "20px" }}>
          <h3>Submitted Feedback</h3>
          <p>
            {submittedData.name} | {submittedData.email} | {submittedData.feedback}
          </p>
        </div>
      )}
    </>
  );
}


export default EventFeedback;