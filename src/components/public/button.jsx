export const ButtonDark = ({ type = "button", onClick, children, className = "" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-primary border border-primary text-white rounded-md hover:bg-buttonBlue transition ${className}`}
    >
      {children}
    </button>
  );
};



export const ButtonLight = ({ onClick, children, className = "" }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`bg-white border border-primary text-primary rounded-md hover:bg-buttonBlue hover:text-white transition ${className}`}
        >
            {children}
        </button>
    );
};
