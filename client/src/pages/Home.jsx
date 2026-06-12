import { useState } from "react";
import axios from "axios";

function Home() {

  const [form, setForm] = useState({
    zodiac: "",
    birthMonth: "",
    purpose: "",
    budget: ""
  });

  const [results, setResults] = useState([]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const res = await axios.post(
      "http://localhost:5000/api/recommend",
      form
    );

    setResults(res.data);
  };

  return (
    <div className="container">

      <h1>Gemstone Recommendation App</h1>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Zodiac"
          onChange={(e) =>
            setForm({ ...form, zodiac: e.target.value })
          }
        />

        <input
          placeholder="Birth Month"
          onChange={(e) =>
            setForm({ ...form, birthMonth: e.target.value })
          }
        />

        <input
          placeholder="Purpose"
          onChange={(e) =>
            setForm({ ...form, purpose: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Budget"
          onChange={(e) =>
            setForm({ ...form, budget: e.target.value })
          }
        />

        <button type="submit">
          Get Recommendations
        </button>

      </form>

      <div>

        {results.map((stone) => (
          <div key={stone.name}>

            <h2>{stone.name}</h2>

            <p>{stone.description}</p>

            <p>
              Confidence: {stone.confidence}%
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Home;