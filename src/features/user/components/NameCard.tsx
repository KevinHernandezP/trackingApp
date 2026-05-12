interface Props {
  name: string
}

export const NameCard = ({ name }: Props) => {
  return (
    <div className="flex flex-col items-center gap-3 py-2 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-2xl">
        👋
      </div>
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400">
        Nombre capturado
      </p>
      <h2 className="text-3xl font-bold text-gray-900">{name}</h2>
    </div>
  )
}
