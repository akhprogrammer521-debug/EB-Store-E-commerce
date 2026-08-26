const GroupSelection = ({ title, numOfSelected, onReset }) => {
    return (
        <>
            <div className="group-selection">
                <div>
                    <p className="fw-bold title-of-category">{title}</p>
                </div>
                <div className="d-flex justify-content-between">
                    <p>{numOfSelected} Selected </p>
                    <button type="button" className="filter-reset" onClick={onReset} disabled={numOfSelected === 0}>Reset</button>
                </div>
            </div>
        </>
    )
}

export default GroupSelection
