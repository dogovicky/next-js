"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Ticket } from "../TicketList";

const CreateForm = () => {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [priority, setPriority] = useState("Low");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const ticket: Ticket = {
            id: 2,
            title: title,
            body: body,
            priority: priority,
            user_email: 'user@example.com' 
        }

        const res = await fetch('http://localhost:4000/tickets', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(ticket),
        });

        if (!res.ok) {
            console.error('Failed to create ticket');
            
        } else {
            setTitle("");
            setBody("");
            setPriority("Low");
            router.push('/tickets');
        }

        setIsLoading(false);
    }

    return (
        <>
            <main>
                <form action="" className="w-1/2 ">
                    <label htmlFor="">
                        <span>Title:</span>
                        <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />
                    </label>
                    <label htmlFor="">
                        <span>Body:</span>
                        <input type="text" required value={body} onChange={(e) => setBody(e.target.value)} />
                    </label>
                    <label htmlFor="">
                        <span>Priority</span>
                        <select name="" id="" value={priority} onChange={(e) => setPriority(e.target.value)}>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </label>

                    <button className="bg-primary px-2 py-3" onClick={handleSubmit} disabled={isLoading}>
                        {isLoading ? "Creating..." : "Add Ticket"}
                    </button>
                </form>
            </main>
        </>
    )
}

export default CreateForm