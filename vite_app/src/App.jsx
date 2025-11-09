import React, { useState } from "react";

function App() {
  const choices = [
    { name: "rock", icon: "🪨" },
    { name: "paper", icon: "📄" },
    { name: "scissors", icon: "✂️" }
  ];

  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  const handlePlay = (user) => {
    const computer = choices[Math.floor(Math.random() * choices.length)];
    setUserChoice(user);
    setComputerChoice(computer.name);
    setResult(getResult(user, computer.name));
  };

  const getResult = (user, computer) => {
    if (user === computer) return "🤝 It's a draw!";
    if (
      (user === "rock" && computer === "scissors") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissors" && computer === "paper")
    ) {
      return "🎉 You win!";
    }
    return "💻 Computer wins!";
  };

  const getIcon = (name) => {
    return choices.find((c) => c.name === name)?.icon || "";
  };

  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gradient-to-br from-indigo-500 to-purple-600 overflow-hidden">
      <div className="text-center p-8 text-white font-sans w-full max-w-3xl">
        <h1 className="text-4xl mb-8 drop-shadow-md font-bold">
          Rock Paper Scissors
        </h1>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {choices.map((choice) => (
            <button
              key={choice.name}
              onClick={() => handlePlay(choice.name)}
              className="bg-white text-gray-800 font-semibold rounded-xl px-6 py-4 text-lg shadow-lg min-w-[140px] hover:scale-105 transition-all"
            >
              <span className="text-3xl block mb-1">{choice.icon}</span>
              {choice.name.toUpperCase()}
            </button>
          ))}
        </div>

        {userChoice && (
          <div className="bg-white/20 rounded-xl p-6 backdrop-blur-md shadow-xl inline-block min-w-[300px]">
            <p className="text-lg font-medium">
              <strong>You:</strong> {getIcon(userChoice)} {userChoice}
            </p>
            <p className="text-lg font-medium">
              <strong>Computer:</strong> {getIcon(computerChoice)}{" "}
              {computerChoice}
            </p>
            <h2 className="mt-4 text-2xl font-bold animate-fade-in">{result}</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
