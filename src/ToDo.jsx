import React from "react";

const ToDo = ({ list, isDone }) => {
  let content;
  if (isDone === "true") {
    content = <h3>I have done {list}</h3>;
  } else {
    content = <h3>I have not done {list}</h3>;
  }

  return <div>{content}</div>;
};

export default ToDo;
