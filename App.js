const root = ReactDOM.createRoot(document.getElementById("root"));

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "This is H1 tag"),
    React.createElement("h2", null, "This is H2 tag"),
  ]),
);

root.render(parent);
