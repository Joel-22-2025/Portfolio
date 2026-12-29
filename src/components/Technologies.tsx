const Technologies = ({ liste }: { liste: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {liste.map((t) => (
      <li key={t} className="rounded border border-violet-500/50 bg-violet-500/20 px-2 py-1 text-xs">
        {t}
      </li>
    ))}
  </ul>
)

export default Technologies
