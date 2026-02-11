import EmployersListItem from "../employers-list-item/employers-list-item";

import './employers-list.css'

const EmployersList = ({data,onDelete,onToggleProp,changeSalary}) => {

    const employers = data.map((item) => {
        const {id,  ...itemProps} = item;
        return (
            <EmployersListItem
                changeSalary={changeSalary}
                item={item}
                data={data}
                {...itemProps}
                key={item.id}
                onDelete={() => onDelete(id)}
                onToggleProp={(e) => onToggleProp(id, e.currentTarget.getAttribute('data-toggle'))}
                />
        )
    })

    return (
        <ul className="app-list list-group">
            {employers}
        </ul>
    )
}

export default EmployersList;