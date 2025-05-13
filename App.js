const heading1 = React.createElement("h1", { className: "title" }, "Heading 1");
const heading2 = React.createElement("h1", { className: "title" }, "Heading 2");
const para = React.createElement("p", {}, "A text");

const container = React.createElement("div", { id: "container" }, [
  heading1,
  heading2,
  para,
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(container);
