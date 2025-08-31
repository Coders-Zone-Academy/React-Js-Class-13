const Button = (props) => {
  console.log(props);
  console.count("child component rendered");

  return (
    <div>
      <h1>button component</h1>
      <h2>{props.val}</h2>
    </div>
  );
};

export default Button;
