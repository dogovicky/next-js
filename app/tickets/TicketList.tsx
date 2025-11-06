import Link from 'next/link';

export type Ticket = {
    id: number;
    title: string;
    body: string;
    priority: string;
    user_email: string;
}

async function getTickets() {
    //imitate delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    const res = await fetch('http://localhost:4000/tickets', { next: { revalidate: 0}});

    return res.json();
}

export default async function TicketList() {
    const tickets = await getTickets();
    return (
        <>
            <div>
                {tickets.map((ticket: Ticket) => (
                    <div key={ticket.id}>
                        <Link href={`/tickets/${ticket.id}`}>
                            <h2>{ticket.title}</h2>
                            <p>{ticket.body}</p>
                            <div>
                                <span>Priority: {ticket.priority}</span>
                                <span>User Email: {ticket.user_email}</span>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
            {tickets.length === 0 && (
                <p>There are no open tickets</p>
            )}
        </>
    )
}