import React, { useState } from "react";

function Registration() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [age, setAge] = useState("");

    const [usernameError, setUsernameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [confirmError, setConfirmError] = useState("");
    const [ageError, setAgeError] = useState("");

    const handleRegister = (e) => {
        e.preventDefault();
        let valid = true;

        if (username.length < 2) {
            setUsernameError("Username must be at least 2 characters");
            valid = false;
        } else {
            setUsernameError("");
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.match(emailPattern)) {
            setEmailError("Invalid email format");
            valid = false;
        } else {
            setEmailError("");
        }

        const passPattern = /^(?=.[A-Za-z])(?=.[\d\W]).{9,}$/;
        if (!password) {
            setPasswordError("Password is required");
            valid = false;
        } else if (password.length < 9) {
            setPasswordError("Password must be more than 8 characters");
            valid = false;
        } else if (!passPattern.test(password)) {
            setPasswordError("Password must include letters and numbers/special chars");
            valid = false;
        } else {
            setPasswordError("");
        }

        if (!confirmPassword) {
            setConfirmError("Please confirm your password");
            valid = false;
        } else if (confirmPassword !== password) {
            setConfirmError("Passwords do not match");
            valid = false;
        } else if (confirmPassword.length < 9) {
            setConfirmError("Confirm password must be more than 8 characters");
            valid = false;
        } else {
            setConfirmError("");
        }

        if (!age) {
            setAgeError("Please enter your age");
            valid = false;
        } else if (parseInt(age) <= 60) {
            setAgeError("Age must be above 60");
            valid = false;
        } else {
            setAgeError("");
        }
    };

    const handleCancel = () => {
        setUsername("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setAge("");
        setUsernameError("");
        setEmailError("");
        setPasswordError("");
        setConfirmError("");
        setAgeError("");
    };

    return (
        <form onSubmit={handleRegister}>
            <h2>Registration Page</h2>

            <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            {usernameError && <p style={{ color: "red" }}>{usernameError}</p>}
            <br /><br />

            <input
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            {emailError && <p style={{ color: "red" }}>{emailError}</p>}
            <br /><br />

            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {passwordError && <p style={{ color: "red" }}>{passwordError}</p>}
            <br /><br />

            <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />
            {confirmError && <p style={{ color: "red" }}>{confirmError}</p>}
            <br /><br />

            <input
                type="number"
                placeholder="Enter Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            />
            {ageError && <p style={{ color: "red" }}>{ageError}</p>}
            <br /><br />

            <button type="submit">Register</button>
            <button type="button" onClick={handleCancel} style={{ marginLeft: "10px" }}>
                Cancel
            </button>
        </form>
    );
}

export default Registration; 