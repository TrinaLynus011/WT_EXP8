import React, { useEffect, useState } from "react";
import axios from "axios";
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function App() {
  const [form, setForm] = useState({ campaignName: "", platform: "", budget: "", clicks: "" });
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios.get(`${API_URL}/list`);
      setData(res.data);
    } catch (error) {
      console.error("Error fetching data:", error.message);
      alert("Failed to fetch data. Please make sure the server is running.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/add`, form);
      setForm({ campaignName: "", platform: "", budget: "", clicks: "" });
      fetchData();
    } catch (error) {
      console.error("Error submitting form:", error.message);
      alert("Failed to submit data. Please make sure the server is running.");
    }
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/delete/${id}`);
    fetchData();
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="container">
      <h2>📊 Digital Marketing Campaign Tracker</h2>
      <form onSubmit={handleSubmit} className="form">
        <input 
          placeholder="Campaign Name" 
          value={form.campaignName}
          onChange={(e) => setForm({ ...form, campaignName: e.target.value })}
          required
        />
        <input 
          placeholder="Platform" 
          value={form.platform}
          onChange={(e) => setForm({ ...form, platform: e.target.value })}
          required
        />
        <input 
          type="number" 
          placeholder="Budget" 
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          required
        />
        <input 
          type="number" 
          placeholder="Clicks" 
          value={form.clicks}
          onChange={(e) => setForm({ ...form, clicks: e.target.value })}
          required
        />
        <button type="submit">Add Campaign</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Platform</th>
            <th>Budget</th>
            <th>Clicks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((c) => (
            <tr key={c._id}>
              <td>{c.campaignName}</td>
              <td>{c.platform}</td>
              <td>${c.budget}</td>
              <td>{c.clicks}</td>
              <td>
                <button 
                  className="delete-btn" 
                  onClick={() => handleDelete(c._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
