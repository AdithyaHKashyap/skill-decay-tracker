import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import api from "../api";

export default function CalendarPage() {
  const [topics, setTopics] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    async function fetchTopics() {
      const res = await api.get("/topics");
      setTopics(res.data.topics);
    }

    fetchTopics();
  }, []);

  function hasReview(date) {
    return topics.some((topic) => {
      const reviewDate = new Date(topic.nextReviewDate);

      return (
        reviewDate.getDate() === date.getDate() &&
        reviewDate.getMonth() === date.getMonth() &&
        reviewDate.getFullYear() === date.getFullYear()
      );
    });
  }

  const topicsForSelectedDate = topics.filter((topic) => {
  const reviewDate = new Date(topic.nextReviewDate);

  return (
    reviewDate.getDate() === selectedDate.getDate() &&
    reviewDate.getMonth() === selectedDate.getMonth() &&
    reviewDate.getFullYear() === selectedDate.getFullYear()
  );
});

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Review Calendar
      </h1>

      <Calendar
        value={selectedDate}
        onChange={setSelectedDate}
        tileClassName={({ date }) =>
          hasReview(date) ? "review-day" : ""
        }
      />
       <div className="mt-8">
      <h2 className="text-2xl font-semibold mb-4">
        Topics Due
      </h2>

      {topicsForSelectedDate.length === 0 ? (
        <p className="text-gray-500">
          No topics scheduled for this day.
        </p>
      ) : (
        <div className="space-y-3">
          {topicsForSelectedDate.map((topic) => (
            <div
              key={topic._id}
              className="border rounded-lg p-4 shadow-sm"
            >
              <h3 className="font-bold text-lg">{topic.name}</h3>
              <p>{topic.subject}</p>
              <p>{"⭐".repeat(topic.confidence)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
    </div>
  );
}