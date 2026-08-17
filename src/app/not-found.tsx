export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          fontFamily: "system-ui, sans-serif",
          background: "#FAF6F3",
          color: "#292625",
        }}
      >
        <h1 style={{ fontSize: "2rem" }}>Page not found</h1>
        <a href="/" style={{ color: "#C98F91" }}>
          Return home
        </a>
      </body>
    </html>
  );
}
