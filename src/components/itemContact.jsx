import "./itemContact.css";

function Card({ id, name, phone, email, Delete }) {
    return (
        <div className="ContactsCard">
            <p className="ContactsCard__name"> Name: {name}</p>
            <p className="ContactsCard__phone">Phone: {phone}</p>
            <p className="ContactsCard__email">Email: {email}</p>

            <button className="ContactsCard__delete-btn" onClick={() => Delete(id)}> Delete </button>

            
        </div>
    );
}

export default Card;

