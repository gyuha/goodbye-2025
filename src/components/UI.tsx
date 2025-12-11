import { useState } from "react"

type UIProps = {
    names: string[]
    setNames: (names: string[]) => void
    winner: string | null
    onReset: () => void
}

export function UI({ names, setNames, winner, onReset }: UIProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [inputName, setInputName] = useState("")

    const addName = () => {
        if (inputName.trim()) {
            setNames([...names, inputName.trim()])
            setInputName("")
        }
    }

    const removeName = (index: number) => {
        setNames(names.filter((_, i) => i !== index))
    }

    return (
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
            {/* Header / Settings Button */}
            <div style={{ padding: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", pointerEvents: "auto" }}>
                <h1 style={{
                    margin: 0,
                    color: "#222",
                    fontSize: "1.8rem",
                    fontWeight: 800,
                    textShadow: "0 2px 10px rgba(0,0,0,0.1)"
                }}>
                    Lottery 3D
                </h1>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        padding: "10px 20px",
                        borderRadius: "12px",
                        border: "1px solid rgba(255,255,255,0.5)",
                        background: "rgba(255,255,255,0.6)",
                        backdropFilter: "blur(10px)",
                        color: "#333",
                        cursor: "pointer",
                        fontWeight: 600,
                        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                        transition: "all 0.2s ease"
                    }}
                >
                    {isOpen ? "Close" : "Settings"}
                </button>
            </div>

            {/* Settings Modal */}
            {isOpen && (
                <div style={{
                    position: "absolute", top: 80, right: 24, width: 320,
                    background: "rgba(255, 255, 255, 0.85)",
                    backdropFilter: "blur(20px)",
                    borderRadius: 24, padding: 24,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                    pointerEvents: "auto",
                    border: "1px solid rgba(255,255,255,0.5)",
                    maxHeight: "80vh", overflowY: "auto"
                }}>
                    <h3 style={{ marginTop: 0, color: "#333", fontSize: "1.2rem" }}>Participants ({names.length})</h3>
                    <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                        <input
                            value={inputName}
                            onChange={(e) => setInputName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addName()}
                            placeholder="Enter name..."
                            style={{
                                flex: 1, padding: "10px 14px", borderRadius: 10,
                                border: "1px solid #ddd", background: "white",
                                fontSize: "1rem", outline: "none"
                            }}
                        />
                        <button onClick={addName} style={{
                            padding: "10px 16px", background: "#333", color: "white",
                            border: "none", borderRadius: 10, fontWeight: 600, cursor: "pointer"
                        }}>
                            Add
                        </button>
                    </div>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {names.map((name, i) => (
                            <li key={i} style={{
                                display: "flex", justifyContent: "space-between", alignItems: "center",
                                padding: "10px 0", borderBottom: "1px solid rgba(0,0,0,0.05)",
                                fontSize: "0.95rem", color: "#444"
                            }}>
                                <span>{name}</span>
                                <button
                                    onClick={() => removeName(i)}
                                    style={{
                                        background: "rgba(255,0,0,0.1)", border: "none",
                                        color: "#ff4d4d", cursor: "pointer",
                                        width: 24, height: 24, borderRadius: "50%",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: "0.8rem", fontWeight: "bold"
                                    }}
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Instructions */}
            <div style={{
                position: "absolute", bottom: 40, width: "100%", textAlign: "center",
                pointerEvents: "none", color: "#666", fontSize: "1rem",
                opacity: 0.8
            }}>
                Press <span style={{
                    display: "inline-block", padding: "4px 10px",
                    background: "rgba(255,255,255,0.5)", borderRadius: 6,
                    fontWeight: "bold", color: "#333", border: "1px solid rgba(0,0,0,0.1)"
                }}>SPACE</span> to drop a ball
            </div>

            {/* Winner Overlay */}
            {winner && (
                <div style={{
                    position: "absolute", top: 0, left: 0, width: "100%", height: "100%",
                    background: "rgba(0,0,0,0.3)",
                    backdropFilter: "blur(4px)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexDirection: "column", pointerEvents: "auto",
                    zIndex: 10
                }}>
                    <div style={{
                        background: "rgba(255, 255, 255, 0.95)",
                        padding: "50px 80px", borderRadius: 32,
                        textAlign: "center",
                        boxShadow: "0 30px 80px rgba(0,0,0,0.3)",
                        transform: "scale(1)",
                        animation: "popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                    }}>
                        <h2 style={{
                            fontSize: "1.5rem", color: "#666", margin: 0,
                            textTransform: "uppercase", letterSpacing: "2px", fontWeight: 600
                        }}>Winner!</h2>
                        <div style={{
                            fontSize: "4rem", margin: "20px 0", color: "#000",
                            fontWeight: 800, background: "linear-gradient(45deg, #00C9FF, #92FE9D)",
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                        }}>
                            {winner}
                        </div>
                        <button
                            onClick={onReset}
                            style={{
                                padding: "16px 32px", fontSize: "1.2rem",
                                background: "#222", color: "white",
                                border: "none", borderRadius: 16, marginTop: 20,
                                cursor: "pointer", fontWeight: 600,
                                boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
                            }}
                        >
                            Play Again
                        </button>
                    </div>
                    <style>{`
            @keyframes popIn {
              from { transform: scale(0.8); opacity: 0; }
              to { transform: scale(1); opacity: 1; }
            }
          `}</style>
                </div>
            )}
        </div>
    )
}
