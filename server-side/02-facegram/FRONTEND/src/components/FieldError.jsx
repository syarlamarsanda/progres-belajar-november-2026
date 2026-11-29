function FieldError({ messages }) {
  if (!messages) {
    return null
  }

  return messages.map((message) => (
    <div key={message} className="invalid-feedback d-block">
      {message}
    </div>
  ))
}

export default FieldError