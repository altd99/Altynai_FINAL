import { useEffect, useState } from "react";
import "../components/ContactList.css";

import Card from "./itemContact.jsx";

function ContactList() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");


    const [list, setList] = useState([]);

    useEffect(() => {console.log("added", list)}, [list]);


    function Add() {


        if (name.trim() === "") return alert("empty value name");
        if (phone.trim() === "") return alert("empty value phone");
        if (email.trim() === "") return alert("empty value email");

        //proverka
        // const ifExist = list.some(()=> email =

        const newContact = {
            id: Date.now(),
            name,
            phone,
            email,
        };

        setList([...list, newContact]);


        setName("");
        setPhone("");
        setEmail("");
    }

    function Delete(id) {
        setList(list.filter((item) => item.id !== id));
    }

    return (
        <div className="ContactList">

            <h1 className = 'ContactList name_of_doc'>Please confirm form!</h1>
            <h2 className="ContactList title">{ `Name "${name}" is adding now...`}</h2>

            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Write name"/>

            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Write phone"/>

            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Write email"/>

            <button className="ContactList Add-btn" onClick={Add}>Add</button>

            <div className="CardShow">

                

                {list.map((l) => (
                    <Card
                        key={l.id}
                        id={l.id}
                        name={l.name}
                        phone={l.phone}
                        email={l.email}
                        Delete={Delete}
                    />
                ))}
            </div>
        </div>
    );
}

export default ContactList;



