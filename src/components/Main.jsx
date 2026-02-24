import React from 'react'
import './components.css'
import Dice from './Dice'
import resetIcon from '../assets/images/reset.svg'
import { nanoid } from 'nanoid';
import Confetti from 'react-confetti';
import diceIcon from '../assets/images/die.png'

export default function Main() {

    const [dice, setDice] = React.useState(() => generateAllNewDice());
    const [numberOfAttempts, setNumberOfAttempts] = React.useState(0);
    const [currentSelectedNumber, setCurrentSelectedNumber] = React.useState(0);
    const [lockedDice, setLockedDice] = React.useState(0);
    const resetButtonRef = React.useRef(null);

    React.useEffect(() => {
        setLockedDice(dice.filter(d => d.isLocked).length);
    }, [numberOfAttempts]);

    function generateAllNewDice() {
        const newDice = [];
        for (let i = 1; i <= 10; i++) {
            const die = {
                id: nanoid(),
                isSelected: false,
                isLocked: false,
                number: 6
            };
            newDice.push(die);
        }
        return newDice;
    }

    function rollDice() {
        setDice(prevDice => prevDice.map(die => {
            if (die.isSelected && !die.isLocked) {
                return { ...die, isLocked: true };
            } else if (!die.isLocked) {
                const number = Math.floor(Math.random() * 6) + 1;
                return { ...die, number };
            }
            return die;
        }));

        setNumberOfAttempts(prev => prev + 1);
    }

    function toggleDice(id, number) {
        if (numberOfAttempts === 0) {
            return;
        } else if (lockedDice === 0 && number !== currentSelectedNumber) {
            resetDiceSelection();
            setCurrentSelectedNumber(number);
        } else if (number !== currentSelectedNumber) {
            return;
        }

        setDice(prevDice => {
            const newDice = prevDice.map(die => {
                if (id === die.id && !die.isLocked && die.number === number) {
                    return { ...die, isSelected: !die.isSelected }
                }

                return die;
            })

            const selectedDiceCount = newDice.filter(die => die.isSelected).length;
            if (selectedDiceCount === dice.length) {
                setLockedDice(dice.length);
                resetButtonRef.current.focus();
            }

            return newDice;
        });
    }

    function resetDice() {
        setDice(generateAllNewDice());
        setNumberOfAttempts(0);
    }

    function resetDiceSelection() {
        setDice(prevDice => prevDice.map(die => ({ ...die, isSelected: false })))
    }

    const diceElements = dice.map(die => (
        <Dice
            key={die.id} id={die.id}
            diceNumber={die.number}
            className={`dice ${die.isSelected ? "dice-selected" : ""}`}
            onClick={toggleDice}
        />
    ));

    return (
        <>
            {lockedDice === dice.length && <Confetti width={window.innerWidth} height={window.innerHeight} style={{ position: "fixed" }} />}
            <div className="content-box">
                <div className="content-header">
                    <h1 className="content-heading">Tenzies</h1>
                    <p className="content-description">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
                </div>
                <div className="dice-container">
                    {diceElements}
                </div>
                <div className="action-button-container">
                    <button className="btn action-button" onClick={lockedDice < dice.length ? rollDice : resetDice} ref={resetButtonRef}>{lockedDice < dice.length ? "Roll" : "Reset"}</button>
                    {(numberOfAttempts > 0 && lockedDice !== dice.length) && <button className="btn reset-button"><img src={resetIcon} onClick={resetDice}></img></button>}
                </div>
            </div>

            <div className="number-of-attempts">{`Number of rolls: ${numberOfAttempts}`}</div>
            {lockedDice === dice.length && <div className="game-won-notification">You won the game!</div>}

            <img src={diceIcon} alt="Dice Icon" className="dice-icon" />
        </>
    );
}
