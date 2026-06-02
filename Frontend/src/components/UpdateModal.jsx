import { useState } from "react";
import { X } from "lucide-react";
import axios from "axios";

export default function UpdateModal({ open, onClose }) {
  const [type, setType] = useState("text");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    pollQuestion: "",
    pollOptions: ["", ""],
    milestoneLabel: "",
    milestoneValue: "",
    thankedSupporters: "",
  });

  if (!open) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePollOptionChange = (index, value) => {
    const updated = [...form.pollOptions];
    updated[index] = value;
    setForm({ ...form, pollOptions: updated });
  };

  const addPollOption = () => {
    setForm({
      ...form,
      pollOptions: [...form.pollOptions, ""],
    });
  };

  // ======================
  // SUBMIT (FIXED AXIOS)
  // ======================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("type", type);
      formData.append("title", form.title);
      formData.append("description", form.description);

      if (file) {
        formData.append("file", file);
      }

      if (type === "poll") {
        formData.append("pollQuestion", form.pollQuestion);
        formData.append(
          "pollOptions",
          JSON.stringify(form.pollOptions.filter(Boolean)),
        );
      }

      if (type === "milestone") {
        formData.append("milestoneLabel", form.milestoneLabel);
        formData.append("milestoneValue", form.milestoneValue);
      }

      if (type === "thankyou") {
        formData.append(
          "thankedSupporters",
          JSON.stringify(
            form.thankedSupporters
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          ),
        );
      }

      const { data } = await axios.post(
        "http://localhost:5000/api/updates/post",
        formData,
        {
          withCredentials: true, // 🔥 AUTH COOKIE
        },
      );

      console.log("✅ Created Update:", data);

      // RESET
      setForm({
        title: "",
        description: "",
        pollQuestion: "",
        pollOptions: ["", ""],
        milestoneLabel: "",
        milestoneValue: "",
        thankedSupporters: "",
      });

      setFile(null);
      setType("text");

      onClose();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-semibold mb-4">Create Update</h2>

        {/* TYPE */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full border p-2 rounded-lg mb-3"
        >
          <option value="text">Text</option>
          <option value="image">Image</option>
          <option value="video">Video</option>
          <option value="poll">Poll</option>
          <option value="milestone">Milestone</option>
          <option value="thankyou">Thank You</option>
          <option value="achievement">Achievement</option>
        </select>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="title"
            placeholder="Title"
            className="w-full border p-2 rounded-lg"
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            className="w-full border p-2 rounded-lg"
            onChange={handleChange}
          />

          {/* FILE */}
          {(type === "image" || type === "video") && (
            <input
              type="file"
              accept={type === "image" ? "image/*" : "video/*"}
              className="w-full border p-2 rounded-lg"
              onChange={(e) => setFile(e.target.files[0])}
            />
          )}

          {/* POLL */}
          {type === "poll" && (
            <div className="space-y-2">
              <input
                name="pollQuestion"
                placeholder="Poll Question"
                className="w-full border p-2 rounded-lg"
                onChange={handleChange}
              />

              {form.pollOptions.map((opt, i) => (
                <input
                  key={i}
                  value={opt}
                  onChange={(e) => handlePollOptionChange(i, e.target.value)}
                  placeholder={`Option ${i + 1}`}
                  className="w-full border p-2 rounded-lg"
                />
              ))}

              <button
                type="button"
                onClick={addPollOption}
                className="text-sm text-blue-600"
              >
                + Add option
              </button>
            </div>
          )}

          {/* MILESTONE */}
          {type === "milestone" && (
            <div className="space-y-2">
              <input
                name="milestoneLabel"
                placeholder="Milestone Label"
                className="w-full border p-2 rounded-lg"
                onChange={handleChange}
              />

              <input
                name="milestoneValue"
                placeholder="Milestone Value"
                className="w-full border p-2 rounded-lg"
                onChange={handleChange}
              />
            </div>
          )}

          {/* THANK YOU */}
          {type === "thankyou" && (
            <input
              name="thankedSupporters"
              placeholder="Supporter IDs (comma separated)"
              className="w-full border p-2 rounded-lg"
              onChange={handleChange}
            />
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#7b3f22] text-white py-2 rounded-lg"
          >
            {loading ? "Posting..." : "Post Update"}
          </button>
        </form>
      </div>
    </div>
  );
}
