import React, { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";
import axios from "axios";

function Header({ user, setUser }) {
  return (
    <header style={{ padding: 12, background: "#0b5", marginBottom: 8 }}>
      <h1>Wolde Driving School</h1>
      <nav>
        <Link to="/">Home</Link> | <Link to="/lessons">Lessons</Link> |{" "}
        <Link to="/roadtest">Road Test</Link> |{" "}
        <Link to="/payment">Payment</Link> | <Link to="/contact">Contact</Link>{" "}
        |{" "}
        {user ? (
          <>
            Hi {user.name}{" "}
            <button
              onClick={() => {
                localStorage.removeItem("token");
                setUser(null);
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/auth">Login</Link>
        )}
      </nav>
    </header>
  );
}

function Home() {
  return (
    <div style={{ padding: 12 }}>
      <h2>Welcome to Wolde Driving School</h2>
      <p>Learn safe driving and prepare for your road test here.</p>
    </div>
  );
}

function Auth({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        await axios.post("http://localhost:4000/api/auth/register", {
          name,
          email,
          password,
        });
        alert("Registered! Now please log in.");
        setIsRegister(false);
        return;
      }
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
    } catch {
      alert("Authentication failed");
    }
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>{isRegister ? "Register" : "Login"}</h2>
      <form onSubmit={submit}>
        {isRegister && (
          <input
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">{isRegister ? "Register" : "Login"}</button>
      </form>
      <button onClick={() => setIsRegister((v) => !v)}>
        {isRegister ? "Switch to Login" : "Switch to Register"}
      </button>
    </div>
  );
}

function Lessons() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    packageType: "standard",
    preferredDate: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return alert("Please log in first");
    try {
      await axios.post("http://localhost:4000/api/register/lesson", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Driving lesson registered");
    } catch {
      alert("Error submitting lesson registration");
    }
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Register for Driving Lessons</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Full name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          required
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <select
          value={form.packageType}
          onChange={(e) => setForm({ ...form, packageType: e.target.value })}
        >
          <option value="standard">Standard (5 hours)</option>
          <option value="intensive">Intensive (10 hours)</option>
        </select>
        <input
          type="date"
          value={form.preferredDate}
          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

function RoadTest() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    licenseNumber: "",
    preferredDate: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return alert("Please log in first");
    try {
      await axios.post("http://localhost:4000/api/register/roadtest", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Road test registered");
    } catch {
      alert("Error submitting road test registration");
    }
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Register for Road Test</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Full name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          required
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="License number"
          value={form.licenseNumber}
          onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
          required
        />
        <input
          type="date"
          value={form.preferredDate}
          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

function Payment() {
  const [amount, setAmount] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return alert("Please log in first");
    try {
      await axios.post(
        "http://localhost:4000/api/payment",
        { amount, description: "Lesson payment" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Payment recorded (demo)");
    } catch {
      alert("Payment error");
    }
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Payment</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button type="submit">Pay</button>
      </form>
    </div>
  );
}

function Contact() {
  const [msg, setMsg] = useState({ name: "", email: "", message: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/api/contact", msg);
      alert("Message sent!");
    } catch {
      alert("Error sending message");
    }
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Contact Us</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Name"
          value={msg.name}
          onChange={(e) => setMsg({ ...msg, name: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          value={msg.email}
          onChange={(e) => setMsg({ ...msg, email: e.target.value })}
          required
        />
        <textarea
          placeholder="Message"
          value={msg.message}
          onChange={(e) => setMsg({ ...msg, message: e.target.value })}
          required
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      <Header user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth setUser={setUser} />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/roadtest" element={<RoadTest />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}
