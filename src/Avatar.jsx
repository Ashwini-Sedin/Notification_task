const Avatar = ({user}) => {
      if (!user) return null;
    return user.avatarUrl ?(
    <img src={user.avatarUrl} alt="avatar" width="50"/>
    ):
    <div style={{ width: "50px", height: "50px", background: "#039c9e", textAlign: "center",margin:"2px solid black" ,borderRadius:"50px"}}>
        {user.name[0]}
    </div>
}

export default Avatar