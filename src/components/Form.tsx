import React, { useState } from 'react'

export default function Form() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState({name: '', email: ''});
    const validate = () => {
        const newErrors = {name: '', email: ''};
        if (name.trim() === '') {
            newErrors.name = 'Ten khong duoc de trong';
        }
        if (email.trim() === '') {
            newErrors.email = 'Email khong duoc de trong';
        }
        if (email && !/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email khong hop le';
        }
        setErrors(newErrors);
        return newErrors.name === '' && newErrors.email === '';
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert(`Dang ky thanh cong: ${name}, ${email}`);
            setName('');
            setEmail('');
            setErrors({name: '', email: ''});
        }
    }

  return (
    <div style={{border: '1px solid black', padding: '10px', marginTop: '20px', width: "fit-content"}}>
      <form action="">
        <h2>Dang ky</h2>
        <div>
            <label>Ten</label><br />
            <input value={name} onChange={e => setName(e.target.value)} />
            {errors.name && <p style={{color: 'red'}}>{errors.name}</p>}
        </div>
        <div>
            <label>Email</label><br />
            <input value={email} onChange={e => setEmail(e.target.value)} />
            {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}
        </div>
        <button onClick={handleSubmit}>Dang ky</button>
      </form>
    </div>
  )
}
