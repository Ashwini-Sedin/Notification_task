const Alert = ({type,message}) => {
    const color=
    type==="success"?"green":
    type==="error" ?"red":
    type==="warning"?"orange":
    "blue";

  return (
   <p style={{ color }}>{message}</p>
  )
}

export default Alert