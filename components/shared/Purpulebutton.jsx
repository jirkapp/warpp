const Button = ({ disabled = false, title, type = "button" }) => {
  return (
    <button disabled={disabled} type={type} className="warp-access-button">
      <span>{title}</span>
    </button>
  );
};

export default Button;
