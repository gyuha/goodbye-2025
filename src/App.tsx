import { useState, useEffect, useCallback } from "react"
import { v4 as uuidv4 } from "uuid"
import { Scene } from "./components/Scene"
import { Ball } from "./components/Ball"
import { UI } from "./components/UI"

type BallData = {
  id: string
  name: string
  position: [number, number, number]
}

export default function App() {
  const [names, setNames] = useState<string[]>(["Alice", "Bob", "Charlie", "David", "Eve"])
  const [balls, setBalls] = useState<BallData[]>([])
  const [winner, setWinner] = useState<string | null>(null)

  // Prevent spamming if needed, but for now we allow multiple drops
  // const droppingRef = useRef(false)

  const dropBall = useCallback(() => {
    if (winner || names.length === 0) return

    // Pick random name
    const randomName = names[Math.floor(Math.random() * names.length)]

    // Create new ball
    const newBall: BallData = {
      id: uuidv4(),
      name: randomName,
      // Randomize start position slightly above the box
      position: [Math.random() * 2 - 1, 15, Math.random() * 2 - 1]
    }

    setBalls((prev) => [...prev, newBall])
  }, [names, winner])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        dropBall()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [dropBall])

  const handleWin = useCallback((name: string) => {
    if (!winner) {
      setWinner(name)
      // Check if we need to remove the ball or stop simulation?
      // For now, just show winner.
    }
  }, [winner])

  const resetGame = () => {
    setBalls([])
    setWinner(null)
  }

  return (
    <>
      <Scene>
        {balls.map((ball) => (
          <Ball
            key={ball.id}
            position={ball.position}
            name={ball.name}
            onWin={handleWin}
          />
        ))}
      </Scene>
      <UI
        names={names}
        setNames={setNames}
        winner={winner}
        onReset={resetGame}
      />
    </>
  )
}


// Wait, I can't return null and have it render. 
// I should modify Ball.tsx to include the win logic.
