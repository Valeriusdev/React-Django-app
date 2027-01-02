function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="bg-red-100 text-red-700 px-4 py-2 rounded-lg w-full max-w-xs"
    >
      {message}
    </div>
  );
}

export default ErrorMessage;
