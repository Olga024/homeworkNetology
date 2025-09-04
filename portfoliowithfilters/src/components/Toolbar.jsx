
const Toolbar = ({ filters, selected, onSelectFilter }) => {
    return (
        <div className="toolbar">
            {filters.map((filter) => (
                <div key={filter}>
                    <button
                        type="button"
                        disabled={filter === selected}
                        onClick={() => onSelectFilter(filter)}
                    >
                        {filter}
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Toolbar;