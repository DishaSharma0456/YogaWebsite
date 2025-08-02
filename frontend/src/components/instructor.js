import React, { useState } from "react";
import best_img from "../images/best_img.png";
import axios from 'axios';


function Instructor() {
  const [data,setData]=useState([]);
  const getInstructor=async()=>{
    const response=await axios.get('http://localhost:8000/instructor');
    console.log(response);
    setData(response.data);
    console.log(data);
  }
  return (
    <section className="instructor">
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-sm-12">
            <h1 className="h1_text">
              BEST
              <br />
              INSTRUCTOR
            </h1>
            <p className="instructor_text">
              At YOGA BLISS, our yoga instructors are more than just experts;
              they are devoted to sharing the transformative power of yoga with
              a genuine passion. Each instructor is highly qualified, certified
              by respected organizations, and brings a wealth of teaching
              experience to the mat. With unique teaching styles and deep-rooted
              philosophies, they cater to yogis of all levels."
            </p>
            {/* <p>
              {data.length>0 ? data[0].instructorName:''}
            </p> */}
            {data.map((instructor)=>{
              return <div className="instructor_text2">
                <table className="instructor_table">
                  <tr>
                    <td>{instructor.instructorId}</td>
                    <td>{instructor.instructorName}</td>
                    <td>{instructor.dateOfJoining}</td>
                    <td>{instructor.specialization}</td>
                    <td>{instructor.certification}</td>
                  </tr>
                </table>
                    
                  
              </div>
            })}
            <div className="button2">
              <button onClick={()=>{getInstructor()}}>READ MORE</button>
            </div>
          </div>
          <div className="col-md-6 col-sm-12 img-col">
            <img src={best_img} className=" best_img" />
          </div>
        </div>
      </div>
    </section>
  );
}
export default Instructor;
