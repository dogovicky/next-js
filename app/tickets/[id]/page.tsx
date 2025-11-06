import { notFound } from "next/navigation";
import { Ticket } from "../TicketList";

export const dynamicParams = true;

export async function generateStaticParams() {
  const res = await fetch('http://localhost:4000/tickets');
  const tickets: Ticket[] = await res.json();

  return tickets.map((ticket) => ({ id: ticket.id.toString()}))
}

type TicketID = {
  params: Promise<{id: string}>
}

async function getTicket(id: number) {
  //imitate delay
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const res = await fetch(`http://localhost:4000/tickets/${id}`,
      { next: { revalidate: 60}
  });

  if(!res.ok) {
    notFound();
  }

  return res.json();
}

const TicketDetails = async ({ params }: TicketID) => {
  const ticket = await getTicket(Number((await params).id));
  return (
    <main>
        <div>
          <h2>Ticket details</h2>
          <div>
            <h2>{ticket.title}</h2>
            <div>
              <p>{ticket.body}</p>
              <span>{ticket.user_email}</span>
              <span>{ticket.priority}</span>
            </div>
          </div>
        </div>
    </main>
  )
}

export default TicketDetails