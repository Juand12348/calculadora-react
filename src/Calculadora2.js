function Calculadora2({ onClick, children, ...props }) {
  return (
    <button onClick={onClick} {...props}>
      {" "}
      {children}
    </button>
  );
}

export default Calculadora2;
