function Input(props) {
  return (
    <input
      type="text"
      {...props}
      className="border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  );
}

export default Input;
