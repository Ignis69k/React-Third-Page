function Title(props) {
    const { showO, SAC, xacolors } = props
    return (
        <div className='text-center text-3xl text-blue-500 font-bold'>
            {showO}
            <span style={{border:'2px solid black'}} className={`${xacolors} rounded-xl`}>
                {SAC}
            </span>
            <hr className='w-4/5 mx-auto' />
        </div>
    )
}

export default Title