import { useRef, useState } from "react";
import "./UserRegistration.css";

const hobbies = [
  {
    value: "music",
    name: "Music",
  },
  {
    value: "movie",
    name: "Movies",
  },
  {
    value: "plastic-model",
    name: "Plastic Model",
  },
];

const genders = [
  {
    value: "male",
    name: "Male",
  },
  {
    value: "female",
    name: "Female",
  },
  {
    value: "others",
    name: "Others",
  },
];

// Each department has its own list of job positions
const departments = [
  {
    value: "accounting",
    name: "Accounting",
    positions: [
      { value: "accountant", name: "Accountant" },
      { value: "auditor", name: "Auditor" },
      { value: "financial-analyst", name: "Financial Analyst" },
    ],
  },
  {
    value: "it",
    name: "IT",
    positions: [
      { value: "developer", name: "Developer" },
      { value: "system-analyst", name: "System Analyst" },
      { value: "network-engineer", name: "Network Engineer" },
    ],
  },
  {
    value: "administration",
    name: "Administration",
    positions: [
      { value: "general-staff", name: "General Staff" },
      { value: "hr-officer", name: "HR Officer" },
      { value: "office-manager", name: "Office Manager" },
    ],
  },
];

const defaultDepartment = departments[0].value;
const defaultGender = genders[0].value;

function UserRegistration() {
  const formRef = useRef(null);
  const [department, setDepartment] = useState(defaultDepartment);
  const [submittedData, setSubmittedData] = useState(null);

  const positions = departments.find((d) => d.value === department).positions;

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(formRef.current);

    setSubmittedData({
      Username: formData.get("username"),
      Firstname: formData.get("firstname"),
      Lastname: formData.get("lastname"),
      Hobbies: formData.getAll("hobbies").join(", "),
      Gender: formData.get("gender"),
      Department: formData.get("department"),
      Job: formData.get("position"),
    });
  }

  // The reset button restores the inputs; we only need to reset the state
  function handleReset() {
    setDepartment(defaultDepartment);
    setSubmittedData(null);
  }

  return (
    <div className="registration">
      <h1>User Registration</h1>
      <hr />
      <form ref={formRef} onSubmit={handleSubmit} onReset={handleReset}>
        <div className="row">
          <label htmlFor="username">Username</label>
          <input type="text" id="username" name="username" />
        </div>
        <div className="row">
          <label htmlFor="firstname">Firstname</label>
          <input type="text" id="firstname" name="firstname" />
        </div>
        <div className="row">
          <label htmlFor="lastname">Lastname</label>
          <input type="text" id="lastname" name="lastname" />
        </div>
        <div className="row">
          <span id="gender-label">Gender</span>
          <div className="options" role="group" aria-labelledby="gender-label">
            {genders.map((gender, index) => (
              <label key={gender.value} htmlFor={`gender-${index + 1}`}>
                <input
                  type="radio"
                  id={`gender-${index + 1}`}
                  name="gender"
                  value={gender.value}
                  defaultChecked={gender.value === defaultGender}
                />
                {gender.name}
              </label>
            ))}
          </div>
        </div>
        <div className="row">
          <span id="hobby-label">Hobbies</span>
          <div className="options" role="group" aria-labelledby="hobby-label">
            {hobbies.map((hobby, index) => (
              <label key={hobby.value} htmlFor={`hobby-${index + 1}`}>
                <input
                  type="checkbox"
                  id={`hobby-${index + 1}`}
                  name="hobbies"
                  value={hobby.value}
                />
                {hobby.name}
              </label>
            ))}
          </div>
        </div>
        <div className="row">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            {departments.map((d) => (
              <option key={d.value} value={d.value}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <div className="row">
          <label htmlFor="position">Job Position</label>
          {/* key: start at the first position when the department changes */}
          <select key={department} id="position" name="position">
            {positions.map((position) => (
              <option key={position.value} value={position.value}>
                {position.name}
              </option>
            ))}
          </select>
        </div>
        <hr />
        <div className="actions">
          <button type="reset">Reset</button>
          <button type="submit">Submit</button>
        </div>
      </form>

      {submittedData && (
        <dl className="result">
          {Object.entries(submittedData).map(([label, value]) => (
            <div className="row" key={label}>
              <dt>{label}</dt>
              <dd>{value || "-"}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export default UserRegistration;
