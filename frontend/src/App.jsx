import { useState, useEffect } from "react";

const API_BASE = "http://localhost:9090";

export default function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTickets = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/tickets`);
      const data = await res.json();
      setTickets(data);
    } catch (err) {
      console.error("Error fetching tickets:", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill both fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/tickets/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      const data = await res.json();
      setPriority(data.predictedPriority);
      setTitle("");
      setDescription("");
      fetchTickets();
    } catch (err) {
      console.error("Error:", err);
      alert("Backend not running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg border border-gray-200 rounded-2xl p-10">

        {/* HEADER */}
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          Customer Support Ticket Predictor
        </h1>
        <p className="text-center text-gray-500 mt-1">
          Powered by Java, MongoDB & Data Structures
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-10">

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-gray-50 border border-gray-200 p-6 rounded-xl shadow-sm"
          >
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Create Ticket
            </h2>

            <label className="text-gray-700 font-medium block mb-1">
              Title
            </label>
            <input
              className="w-full p-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-300 outline-none mb-4"
              placeholder="Ex: Login issue"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className="text-gray-700 font-medium block mb-1">
              Description
            </label>
            <textarea
              className="w-full p-3 h-32 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-300 outline-none"
              placeholder="Describe the issue clearly..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-sm font-semibold shadow transition-all"
            >
              {loading ? "Predicting..." : "Predict Priority"}
            </button>
          </form>

          {/* RESULT PANEL */}
          <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Predicted Priority
            </h2>

            {priority ? (
              <p
                className={`text-4xl font-bold text-center mb-3 ${
                  priority === "HIGH"
                    ? "text-red-600"
                    : priority === "MEDIUM"
                    ? "text-yellow-600"
                    : "text-green-600"
                }`}
              >
                {priority}
              </p>
            ) : (
              <p className="text-center text-gray-500">
                Submit a ticket to predict priority.
              </p>
            )}

            <p className="text-center text-gray-400 text-sm mt-2">
              Simple rule-based scoring using Java data structures.
            </p>
          </div>
        </div>

        {/* TICKET HISTORY */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Recent Tickets
          </h2>

          {tickets.length === 0 ? (
            <p className="text-gray-500">No tickets yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="p-5 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition"
                >
                  <p className="font-semibold text-gray-800">{ticket.title}</p>
                  <p className="text-gray-500 text-sm">{ticket.description}</p>

                  <p
                    className={`mt-2 font-bold ${
                      ticket.predictedPriority === "HIGH"
                        ? "text-red-600"
                        : ticket.predictedPriority === "MEDEDIUM"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {ticket.predictedPriority}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(ticket.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
