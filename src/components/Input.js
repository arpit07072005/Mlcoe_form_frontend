import axios from 'axios';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ReCAPTCHA from 'react-google-recaptcha';
const Input = ({handleevent}) => {
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const [team, setTeam] = useState('');
  const [name, setName] = useState('');
  const [branch, setBranch] = useState('');
  const [univRoll, setUnivRoll] = useState('');
  const [gender, setGender] = useState('');
  const [scholarType, setScholarType] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
 const [captchaSize, setCaptchaSize] = useState('normal');
 const[domain,setDomain]=useState("")
const [captchaToken, setCaptchaToken] = useState('');
const [membersecond , setMembersecond]=useState(false);
const [teamData, setTeamData] = useState([]);
    
// const handleCaptcha = async(token) => {
//     setCaptchaToken(token);
//      try {
//      await axios.post("http://98.85.95.189:5000/api/v1/student/validate", {recaptchaValue:token},{withCredentials:true});
//   } catch (err) {
//     console.error("Captcha verification failed:", err.response?.data || err.message);
//   }
//   };
  const regexPatterns = {
    name: /^[A-Za-z\s]{3,30}$/, 
    team: /^[A-Za-z\s]{3,30}$/, 
    branch: /^[A-Za-z\s]+$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    mobile: /^[0-9]{10}$/, 
    studentNumber: /^[0-9]{5,7}$/,
  };

 const validateField = (field, value) => {
  const pattern = regexPatterns[field];
  if (pattern && !pattern.test(value)) {
    setErrors((prev) => ({ ...prev, [field]: `Invalid ${field}` }));
    return;
  }


  if (field === "studentNumber" && !(value.startsWith("23") || value.startsWith("24"))) {
    setErrors((prev) => ({ ...prev, studentNumber: "Student number must start with 23 or 24" }));
    return;
  }

 
  setErrors((prev) => {
    const { [field]: _, ...rest } = prev;
    return rest;
  });

  
  if ((field === "email" || field === "studentNumber") && email && studentNumber) {
    const emailMatch = email.match(/\d+/g); 
    const numberInEmail = emailMatch ? emailMatch.join('') : '';
    if (!email.includes(studentNumber) || !numberInEmail.includes(studentNumber)) {
      setErrors((prev) => ({
        ...prev,
        email: "Student number does not match with email ID",
      }));
    } else {
      setErrors((prev) => {
        const { email: _, ...rest } = prev;
        return rest;
      });
    }
  }
};


const handleClick = async(e) => {   
    e.preventDefault();
      if (
      !name || !branch || !univRoll || !gender || !scholarType ||
      !studentNumber || !email || !mobile ||!domain ||!team
    ) {
      toast.error("Please fill all the required fields.");
      return;
    }
    if (!email.includes(studentNumber)) {
  toast.error("Student number must match the number in email ID.");
  return;
    }
    if (Object.keys(errors).length === 0) {
      const formData = {
        fullName:name,
        branch:branch,
        rollNumber:univRoll,
        gender:gender,
        scholar:scholarType,
        studentNumber:studentNumber,
        studentEmail:email,
        mobileNumber:mobile,
        domain:domain
      };
      setTeamData([formData]);
      console.log(formData);
      setName('');
      setBranch('');
      setUnivRoll('');
      setGender('');
      setScholarType('');
      setStudentNumber('');
      setEmail('');
      setMobile('');
      setDomain('')
    }
    setMembersecond(true);
  };
  const handlesubmit= async(e)=>{
     e.preventDefault();
      if (
      !name || !branch || !univRoll || !gender || !scholarType ||
      !studentNumber || !email || !mobile ||!domain
    ) {
      toast.error("Please fill all the required fields.");
      return;
    }
    if (!email.includes(studentNumber)) {
  toast.error("Student number must match the number in email ID.");
  return;
    }
    handleevent(teamData[0].studentEmail);
    if (Object.keys(errors).length === 0) {
      const formData = {
        fullName:name,
        branch:branch,
        rollNumber:univRoll,
        gender:gender,
        scholar:scholarType,
        studentNumber:studentNumber,
        studentEmail:email,
        mobileNumber:mobile,
        domain:domain
      };
      try {
  await axios.post("http://localhost:5056/api/v1/student/register",     {
    mem1Name: teamData[0].fullName,
    mem1StudentNumber: teamData[0].studentNumber,
    mem1RollNumber: teamData[0].rollNumber,
    mem1Gender: teamData[0].gender,
    mem1MobileNumber: teamData[0].mobileNumber,
    mem1StudentEmail: teamData[0].studentEmail,
    mem1Branch: teamData[0].branch,
    mem1Scholar: teamData[0].scholar,
    mem2Name: name,
    mem2StudentNumber: studentNumber,
    mem2RollNumber: univRoll,
    mem2Gender: gender,
    mem2MobileNumber: mobile,
    mem2StudentEmail: email,
    mem2Branch: branch,
    mem2Scholar: scholarType,
    tname: team
  }, { withCredentials: true });
} catch (err) {
  console.error("Error:", err.response?.data || err.message);
}
       await axios.post(`http://localhost:5056/api/v1/student/register`,
        {
    mem1Name: teamData[0].fullName,
    mem1StudentNumber: teamData[0].studentNumber,
    mem1RollNumber: teamData[0].rollNumber,
    mem1Gender: teamData[0].gender,
    mem1MobileNumber: teamData[0].mobileNumber,
    mem1StudentEmail: teamData[0].studentEmail,
    mem1Branch: teamData[0].branch,
    mem1Scholar: teamData[0].scholar,
    mem2Name: name,
    mem2StudentNumber: studentNumber,
    mem2RollNumber: univRoll,
    mem2Gender: gender,
    mem2MobileNumber: mobile,
    mem2StudentEmail: email,
    mem2Branch: branch,
    mem2Scholar: scholarType,
    tname: team
  },
        { withCredentials: true } 
      );
       toast.success("Form submitted successfully! 🎉");
       navigate("/Verify");
      setName('');
      setBranch('');
      setUnivRoll('');
      setGender('');
      setScholarType('');
      setStudentNumber('');
      setEmail('');
      setMobile('');
      setDomain('')
    }
  }
  return (
    <div className="inputcontainer">   
      {membersecond ? <h1 className='heading'>Second Member Details</h1> :<h1 className='heading'>Team Leader Details</h1>}
      <form>
        <div className="teamname">
          <label htmlFor="team"> Team Name</label>
          <input
            type="text"
            id="team"
            name="team"
             readOnly={membersecond}
            value={team}
            onChange={(e) => setTeam(e.target.value)}
            onBlur={(e) => validateField("team", e.target.value)}
            required
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </div>
      <div className="name">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={(e) => validateField("name", e.target.value)}
            required
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </div>

        <div className="input">
          <label htmlFor="branch">Branch</label>
          <select
            type="text"
            id="branch"
            name="branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            onBlur={(e) => validateField("branch", e.target.value)}
            required
          >
             <option value="" disabled>Select Branch</option>
              <option value="CSIT">CSIT</option>
              <option value="CSE">CSE</option>
              <option value="CSE(AIML)">CSE(AIML)</option>
               <option value="CSE(DS)">CSE(DS)</option>
                <option value="CSE(HINDI)">CSE(HINDI)</option>
                 <option value="IT">IT</option>
                  <option value="EN">EN</option>
                   <option value="CIVIL">CIVIL</option>
                    <option value="MECHANICAL">MECHANICAL</option>
                    <option value="AIML">AIML</option>
                       <option value="ECE">ECE</option>
                    <option value="CS">CS</option>
                    
            </select>


          {errors.branch && <small className="error">{errors.branch}</small>}
        </div>
        <div className="input">
          <label htmlFor="domain">Domain</label>
          <select
            type="text"
            id="domain"
            name="domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onBlur={(e) => validateField("domain", e.target.value)}
            required
          >
             <option value="" disabled>Select Domain</option>
              <option value="Machine Learning">Machine Learning</option>
              <option value="Web Developer">Web Developer</option>
              <option value="Designer">Designer</option>
            </select>


          {errors.domain && <small className="error">{errors.domain}</small>}
        </div>

        <div className="input">
          <label htmlFor="univRoll">University Roll no.</label>
          <input
            type="text"
            id="univRoll"
            name="univRoll"
            value={univRoll}
            onChange={(e) => setUnivRoll(e.target.value)}
            required
          />
        </div>

        <div className="input1">
          <div className="gender">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="" disabled>Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="scholar">
            <label htmlFor="scholar-type">Scholar</label>
            <select
              name="scholarType"
              value={scholarType}
              onChange={(e) => setScholarType(e.target.value)}
              required
            >
              <option value="" disabled>Select Scholar Type</option>
              <option value="day">Day Scholar</option>
              <option value="hostel">Hosteller</option>
            </select>
          </div>
        </div>

        <div className="input">
          <label htmlFor="student-number">Student Number</label>
          <input
            type="tel"
            name="studentNumber"
            value={studentNumber}
            onChange={(e) => setStudentNumber(e.target.value)}
            onBlur={(e) => validateField("studentNumber", e.target.value)}
            required
          />
          {errors.studentNumber && (
            <small className="error">{errors.studentNumber}</small>
          )}
        </div>

        <div className="input">
          <label htmlFor="email">College Email Id</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={(e) => validateField("email", e.target.value)}
            required
          />
          {errors.email && <small className="error">{errors.email}</small>}
        </div>

        <div className="input">
          <label htmlFor="mobile">Mobile No</label>
          <input
            type="tel"
            name="mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            onBlur={(e) => validateField("mobile", e.target.value)}
            required
          />
          {errors.mobile && <small className="error">{errors.mobile}</small>}
        </div>
       
        
       {membersecond ? <button
          onClick={handlesubmit}
          type="submit"
          className="verifybtn input"
          disabled={Object.keys(errors).length > 0}
        > Submit
        </button> : <button
          onClick={handleClick}
          type="submit"
          className="verifybtn input"
          disabled={Object.keys(errors).length > 0}
        > Next
        </button> }
      </form>
    </div>
  );
};


export default Input;
