import Image from 'next/image';

export default function Clients({ clients }) {
  return (
    <ul className="logos">
      {clients.map((c) => (
        <li key={c.id}>
          <Image src={`/images/clients/${c.id}.png`} alt={c.name} width={c.width} height={c.height} />
        </li>
      ))}
    </ul>
  );
}
