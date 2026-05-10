function Inputs({type,placeholder,value,onChange}){

    return (<div >
        <input
            className="form-control"
            type={type}
            placeholder={placeholder}
            onChange={onChange}
            value={value}
        />
    </div>)


}

export default Inputs;