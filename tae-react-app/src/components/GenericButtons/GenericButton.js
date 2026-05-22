import SampleIcon from "../SampleIcon/SampleIcon";

export default function GenericButton({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: "#007bff",
        color: "#fff",
        border: "none",
        margin: "10px",
        padding: "10px 20px",
        fontSize: "16px",
        display: "inline-block",
      }}
    >
      <SampleIcon />
      {text}
    </button>
  );
}
