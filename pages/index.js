function Home() {
  return (
    <main
      style={{
        maxWidth: "clamp(300px, 90vw, 700px)",
        margin: "0 auto",
        padding: "1rem",
        width: "100%",
      }}
    >
      <h1>SaaS Base</h1>

      <h4>
        It is much easier to build your SaaS from here, as this is made to cover
        the foundational stuff well, and to be extensible 😉
      </h4>

      <p>
        Please, help your fellow developer and{" "}
        <a href="https://github.com/codigoisaac/saas-base">
          give the project a star on GitHub
        </a>{" "}
        🍻
      </p>
    </main>
  );
}

export default Home;
