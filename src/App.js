import React from "react";
import useFetch from "./hooks/useFetch";

function App() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/photos?_limit=12"
  );

  if (loading) return <h2 style={{ color: "white" }}>Loading...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  return (
    <div
      style={{
        backgroundColor: "#000",
        minHeight: "100vh",
        padding: "20px",
        color: "#fff",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Photos
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0px", // IMPORTANT (no gap like screenshot)
        }}
      >
        {data.map((item, index) => (
          <div
            key={item.id}
            style={{
              border: "2px solid white",
              height: "220px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* TOP COLOR BOX */}
            <div
              style={{
                backgroundColor: `hsl(${index * 40}, 70%, 50%)`,
                height: "70%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              600 x 600
            </div>

            {/* TEXT */}
            <p
              style={{
                fontSize: "12px",
                padding: "5px",
                textAlign: "center",
              }}
            >
              {item.title.slice(0, 40)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;