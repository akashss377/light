function LightSwitch({ isBright, changeLight }) {

  return (
    <div>
      <button onClick={changeLight}>
        {isBright ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
}

export default LightSwitch;