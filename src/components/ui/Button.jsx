export default function Button({className, onClick, text,...rest}) {
    return (
        <button className={className} onClick={onClick} {...rest}>{text}</button>
    )
}