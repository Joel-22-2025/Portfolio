import type { ReactNode } from 'react'

const TitreSection = ({ titre, children }: { titre: ReactNode; children: ReactNode }) => (
  <div className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
    <h2 className="mb-4 font-tech text-3xl font-bold md:text-5xl">{titre}</h2>
    <p className="text-base text-gray-300 sm:text-lg md:text-xl">{children}</p>
  </div>
)

export default TitreSection
