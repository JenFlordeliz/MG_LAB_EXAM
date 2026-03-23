import{useState} from "react";
import type {FormEvent, ChangeEvent} from "react";

interface FeedbackData{
    studentName: string;
    studentId: string;
    bookTitle: string;
    Author: string;
    Reason: string;
}

function BookRequest() {
   const [studentName, setstudentName] = useState<string>("");
   const [studentId, setstudentId] = useState<string>("");
   const [bookTitle, setbookTitle] = useState<string>("");
   const [Author, setAuthor] = useState<string>("");
   const [Reason, setReason] = useState<string>("");
   const [submittedData, setsubmittedData] = useState<FeedbackData | null>(null);

   const handleSubmit = (e:FormEvent<HTMLElement>)=> {
    e.preventDefault();

    const data: FeedbackData = {studentName, studentId, bookTitle, Author, Reason};
    setsubmittedData(data);

    setstudentName("");
    setstudentId("");
    setbookTitle("");
    setAuthor("");
    setReason("");
   };

   return(
    <>
    <h2>Book Request Form (Controlled)</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Student Name:</label><br />
          <input
            type="text"
            value={studentName}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setstudentName(e.target.value)
            }
          />
        </div>


        <br />

        <div>
          <label>Student ID:</label><br />
          <input
            type="text"
            value={studentId}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setstudentId(e.target.value)
            }
          />
        </div>

        <br />

        <div>
          <label>Book Title::</label><br />
          <input
            type="text"
            value={bookTitle}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setbookTitle(e.target.value)
            }
          />
        </div>
        <br />
        <div>
          <label>Author: </label><br />
          <input
            type="text"
            value={Author}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setAuthor(e.target.value)
            }
          />
        </div>
        <br />
        <div>
          <label>Author: </label><br />
          <input
            type="text"
            value={Reason}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setReason(e.target.value)
            }
          />
        </div>
        <br/>

        <button type="submit">Submit Controlled From</button>
        </form>

        {submittedData &&(
          <div style={{ marginTop: "20px" }}>
          <h3>Submitted Feedback</h3>
          <p>{submittedData.studentName} {submittedData.studentId} 
          BookRequested "{submittedData.bookTitle}" by {submittedData.Author}. 
          Reason: {submittedData.Reason}</p>


          </div>
          )}
      </>
    );
}
export default BookRequest;

