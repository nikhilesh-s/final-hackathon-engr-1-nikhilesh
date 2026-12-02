import Link from "next/link";

const links = [
  { href: "/demo", label: "Try the demo", primary: true },
  { href: "/senior", label: "Senior view", primary: false },
  { href: "/caretaker", label: "Caretaker view", primary: false },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-8 px-4 py-12">
      <header>
        <h1 className="text-5xl font-bold">Reach</h1>
        <p className="mt-2 text-2xl text-[#2a4a63]">Technology that reaches out for you.</p>
      </header>
      <p>
        Reach checks in on a senior who lives alone and asks for one tap. If there is no answer, it
        alerts a trusted caretaker automatically, so the senior never has to ask for help.
      </p>
      <nav aria-label="Main" className="flex flex-col gap-4">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`flex min-h-14 items-center justify-center rounded-xl border-2 border-[#1d4e7a] px-6 text-xl font-semibold ${
              l.primary ? "bg-[#1d4e7a] text-white" : "bg-white text-[#1d4e7a]"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="rounded-xl border border-[#c5d3de] bg-white p-4 text-[#2e3d4b]">
        Demo data only. Nothing is sent anywhere, and the emergency alert is a display only.
      </p>
    </main>
  );
}
