import { useState } from "react";
import PopUp from "./PopUp";
import MyInput from "./MyInput";

console.log(20 > isNaN);
const Loan = () => {
  const [info, setInfo] = useState({
    name: "",
    phone: "",
    age: "",
    employee: false,
    salary: "less than 500$",
  });

  const [isVisible, setIsVisible] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  function formValid(e) {
    e.preventDefault();
    if (info.phone.length < 8) {
      setIsVisible(true);
      setErrMsg("Phone Number is not valid");
      return;
    } else if (Number(info.age) < 18 || Number(info.age) > 80) {
      setIsVisible(true);
      setErrMsg("Age is not valid");
      return;
    }
    setIsVisible(true);
    setErrMsg("");
  }
  function handleNameInput(value) {
    setInfo({ ...info, name: value });
  }
  function handlePhoneInput(value) {
    setInfo({ ...info, phone: value });
  }
  function handleAgeInput(value) {
    setInfo({ ...info, age: value });
  }
  let btnIsDisabled = info.name === "" || info.age === "" || info.phone === "";
  return (
    <div className="container">
      <form onSubmit={formValid}>
        <div>
          <h1>Requesting A Loan</h1>
        </div>
        <hr />
        <MyInput
          value={info.name}
          handleChange={handleNameInput}
          inputName={"Name:"}
        />
        <MyInput
          value={info.phone}
          handleChange={handlePhoneInput}
          inputName={"Phone:"}
        />
        <MyInput
          value={info.age}
          handleChange={handleAgeInput}
          inputName={"Age:"}
        />
        <label htmlFor="employee">are you employee ?</label>
        <input
          type="checkbox"
          name="employee"
          id="employee"
          checked={info.employee}
          onChange={(e) => {
            setInfo({
              ...info,
              employee: e.target.checked,
            });
          }}
        />
        <label htmlFor="salary">salary:</label>
        <select
          id="salary"
          onChange={(e) => {
            setInfo({
              ...info,
              salary: e.target.value,
            });
          }}
        >
          <option>less than 500$</option>
          <option>between 500$ and 2000$</option>
          <option>more than 2000$</option>
        </select>
        <button
          disabled={btnIsDisabled}
          type="submit"
          className={"submit " + (btnIsDisabled ? "disabled" : "")}
        >
          Submit
        </button>
      </form>
      <PopUp
        errMsg={errMsg}
        isVisible={isVisible}
        onClose={() => setIsVisible(false)}
      />
    </div>
  );
};

export default Loan;
