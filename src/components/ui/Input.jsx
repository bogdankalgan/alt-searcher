export default function Input({type,placeholder, className, value, required, onChange ,...rest}) {
    return (
        <input type={type} className={className} placeholder={placeholder} onChange={onChange} value={value} required={required} {...rest}/>
    )
}