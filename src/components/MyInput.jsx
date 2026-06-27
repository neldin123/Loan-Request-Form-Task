const MyInput = ({ value, handleChange, inputName }) => {
  return (
    <>
      <label>{inputName}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => {
          handleChange(e.target.value);
        }}
      />
    </>
  );
};

export default MyInput;
