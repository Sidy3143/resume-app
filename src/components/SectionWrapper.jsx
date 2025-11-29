function SectionWrapper({title, children}){
    return (
        <div className="form">
            <h1>{title}</h1>
            {children}
        </div>
    )
}

export default SectionWrapper;