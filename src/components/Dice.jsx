
export default function Dice(props) {
    return (
        <button className={props.className} onClick={() => props.onClick(props.id, props.diceNumber)}>{props.diceNumber}</button>
    )
}
