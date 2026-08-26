const SelectItem = ({ title, numSelected, id, checked, onChange }) => {
    return (
        <div className="filter-option d-flex justify-content-between align-items-center">
            <div>
                <input
                    type="checkbox"
                    name={title}
                    id={id}
                    checked={checked}
                    onChange={onChange}
                />
                <label htmlFor={id}> {title}</label>
            </div>
            <span className="text-secondary">{numSelected}</span>
        </div>
    );
};

export default SelectItem;
