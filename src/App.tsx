import { useCallback, useRef, useState } from 'react'
import { ChallengeCard } from './ChallengeCard'
import { challenges } from './challenges'
import { BoltIcon } from './icons'

const INITIAL_INDEX = 0

function randomDifferentIndex(current: number) {
  const offset = 1 + Math.floor(Math.random() * (challenges.length - 1))
  return (current + offset) % challenges.length
}

export default function App() {
  const [challengeIndex, setChallengeIndex] = useState(INITIAL_INDEX)
  const [isRolling, setIsRolling] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  const rollChallenge = useCallback(() => {
    if (isRolling) return
    setIsRolling(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setChallengeIndex((current) => randomDifferentIndex(current))
      setIsRolling(false)
    }, 360)
  }, [isRolling])

  return (
    <main className="drop-zone-app">
      <div className="background-art" aria-hidden="true" />
      <div className="halftone" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Drop Zone home">
          <BoltIcon />
          <span>Drop Zone</span>
        </a>
      </header>

      <section id="top" className="hero" aria-label="Challenge generator">
        <div className="headline-wrap">
          <span className="burst bolt-burst" aria-hidden="true">ϟ</span>
          <span className="burst coral-burst" aria-hidden="true">★</span>
          <h1>
            <span>Your next</span>
            <strong>Challenge</strong>
            <span>just dropped</span>
          </h1>
        </div>

        <ChallengeCard
          challenge={challenges[challengeIndex]}
          isRolling={isRolling}
          onRoll={rollChallenge}
        />
      </section>

      <footer>
        <span>1 challenge. Zero excuses.</span>
        <span className="footer-bolt"><BoltIcon /></span>
        <span>Unofficial fan-made generator.</span>
      </footer>
    </main>
  )
}
