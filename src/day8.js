import{useState} from'react';

function JSForm() {
  const[user,setUser]=useState('');
  function handleChange(e) {
    console.log(e.target.value);
    setUser(e.target.value)
  }
  function handleChangePass(e){
    console.log(e.target.value)
  }

  return (
    <>
    <form action="">
      USERNAME:
      <input type="text" name="username" onChange={handleChange} />
      <br />
      <br />
      PASSWORD:
      <input type="password" name="pass" id="" />
      <br />
      <br />
      <button type="submit">Submit</button>
    </form>
    <h1>Hi{user}</h1>
    </>
  );
}

export default JSForm;