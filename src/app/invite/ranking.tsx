import Image from 'next/image'
import cooper from '@/assets/medal-cooper.svg'
import gold from '@/assets/medal-gold.svg'
import silver from '@/assets/medal-silver.svg'
import { getRanking } from '@/http/api'

export async function Ranking() {
  const { ranking } = await getRanking()

  return (
    <div className="w-full max-w-[440px] space-y-5">
      <h2 className="text-gray-200 text-xl font-heading font-semibold leading-none">
        Ranking de indicações
      </h2>

      <div className="space-y-4">
        {ranking.map((subscriber, index) => {
          let medal = cooper
          const rankingPosition = index + 1

          if (index === 0) {
            medal = gold
          } else if (index === 1) {
            medal = silver
          }

          return (
            <div key={subscriber.id} className="relative rounded-xl bg-gray-700 border border-gray-600 p-6 flex flex-col justify-center gap-3">
              <span className="text-sm text-gray-300 leading-none">
                <span className="font-semibold">{rankingPosition}&ordm;</span> | {subscriber.name}
              </span>

              <span className="font-heading text-2xl font-semibold text-gray-200 leading-none">
                {subscriber.score}
              </span>

              <Image src={medal} alt="" className="absolute top-0 right-8" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
