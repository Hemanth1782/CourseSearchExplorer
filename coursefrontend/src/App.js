import React, { useState } from "react";

function App() {

  const [keyword, setKeyword] = useState("");
  const [course, setCourse] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const searchCourse = async () => {

    if (!keyword) {
      setMessage("Please enter a course keyword");
      setCourse(null);
      return;
    }

    setLoading(true);

    try {

      const response = await fetch(
        `http://localhost:8080/api/courses/search?keyword=${keyword}`
      );

      const text = await response.text();

      if (!text) {
        setCourse(null);
        setMessage("No course found");
        setLoading(false);
        return;
      }

      const data = JSON.parse(text);

      setTimeout(() => {
        setCourse(data);
        setMessage("");
        setLoading(false);
      }, 600);

    } catch (error) {

      setLoading(false);
      setMessage("Error connecting to backend");
      setCourse(null);
    }
  };

  return (

    <div style={styles.page}>

      <div style={styles.overlay}></div>

      <div style={styles.container}>

        <h1 style={styles.heading}>
          Finchtalk Course Explorer
        </h1>

        <p style={styles.subHeading}>
          Discover and explore professional LMS courses instantly
        </p>

        <div style={styles.searchBox}>

          <input
            type="text"
            placeholder="Search courses like React, Java, Python..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={styles.input}
          />

          <button onClick={searchCourse} style={styles.button}>
            Search
          </button>

        </div>

        {loading && (
          <div style={styles.loadingContainer}>
            <div style={styles.loader}></div>
            <p style={styles.loadingText}>Searching courses...</p>
          </div>
        )}

        {message && (
          <div style={styles.messageBox}>
            {message}
          </div>
        )}

        {course && (

          <div style={styles.card}>

            <div style={styles.cardHeader}>
              <h2 style={styles.courseTitle}>
                {course.courseName}
              </h2>

              <span style={styles.levelBadge}>
                {course.level}
              </span>
            </div>

            <div style={styles.infoGrid}>

              <div style={styles.infoItem}>
                <h4>Category</h4>
                <p>{course.category}</p>
              </div>

              <div style={styles.infoItem}>
                <h4>Duration</h4>
                <p>{course.duration}</p>
              </div>

            </div>

            <div style={styles.descriptionBox}>
              <h4>Description</h4>
              <p>{course.description}</p>
            </div>

            <div style={styles.recommendBox}>
              <h4>Recommended For</h4>
              <p>{course.recommendedFor}</p>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    position: "relative",
    overflow: "hidden"
  },

  overlay: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "50%",
    top: "-100px",
    right: "-100px"
  },

  container: {
    width: "90%",
    maxWidth: "750px",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(12px)",
    padding: "45px",
    borderRadius: "24px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
    textAlign: "center",
    color: "white",
    zIndex: 2
  },

  heading: {
    fontSize: "42px",
    marginBottom: "10px",
    fontWeight: "bold"
  },

  subHeading: {
    fontSize: "18px",
    color: "#dbeafe",
    marginBottom: "35px"
  },

  searchBox: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "30px"
  },

  input: {
    width: "420px",
    padding: "16px",
    borderRadius: "12px",
    border: "none",
    fontSize: "16px",
    outline: "none",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
  },

  button: {
    padding: "16px 28px",
    borderRadius: "12px",
    border: "none",
    background: "#38bdf8",
    color: "#0f172a",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s"
  },

  card: {
    marginTop: "20px",
    background: "white",
    color: "#111827",
    borderRadius: "20px",
    padding: "30px",
    textAlign: "left",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)"
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },

  courseTitle: {
    color: "#2563eb",
    margin: 0,
    fontSize: "28px"
  },

  levelBadge: {
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "8px 14px",
    borderRadius: "30px",
    fontWeight: "bold"
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px"
  },

  infoItem: {
    background: "#f8fafc",
    padding: "15px",
    borderRadius: "12px"
  },

  descriptionBox: {
    background: "#f8fafc",
    padding: "18px",
    borderRadius: "12px",
    marginBottom: "15px",
    lineHeight: "1.7"
  },

  recommendBox: {
    background: "#eff6ff",
    padding: "18px",
    borderRadius: "12px",
    lineHeight: "1.7"
  },

  loadingContainer: {
    marginTop: "20px"
  },

  loader: {
    width: "40px",
    height: "40px",
    border: "4px solid rgba(255,255,255,0.3)",
    borderTop: "4px solid white",
    borderRadius: "50%",
    margin: "0 auto",
    animation: "spin 1s linear infinite"
  },

  loadingText: {
    marginTop: "12px",
    color: "#dbeafe"
  },

  messageBox: {
    marginTop: "20px",
    background: "rgba(255,255,255,0.2)",
    padding: "14px",
    borderRadius: "12px",
    fontWeight: "bold"
  }
};

export default App;
