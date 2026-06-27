import "./PopUp.css";
const PopUp = ({ errMsg, isVisible, onClose }) => {
  if (isVisible) {
    return (
      <div className="black-bg" onClick={onClose}>
        <div className="msg" onClick={(e) => e.stopPropagation()}>
          <h1 style={{ color: errMsg !== "" ? "red" : "green" }}>
            {errMsg ? errMsg : "Submitted Successfully"}
          </h1>
        </div>
      </div>
    );
  } else {
    return <></>;
  }
};

export default PopUp;
