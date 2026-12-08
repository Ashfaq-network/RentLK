import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, Star, Users } from 'lucide-react'
import CategoryIcon from './CategoryIcon'
import { getCategory, formatLKR } from '@data/catalog'
import { getProvider } from '@data/providers'

export default function ItemCard({ item, index = 0 }) {
  const category = getCategory(item.category)
  const providers = item.providerIds.map(getProvider).filter(Boolean)
  const rating =
    providers.reduce((sum, p) => sum + p.rating, 0) / (providers.length || 1)
  const verifiedCount = providers.filter((p) => p.verified).length
  const lastVerified = providers
    .map((p) => p.lastVerified)
    .filter(Boolean)
    .sort()
    .at(-1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.045, 0.25), ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/item/${item.slug}`}
        className="group block overflow-hidden rounded-none border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-lift"
      >
        <div className="relative border-b border-line bg-canvas px-5 py-5">
          <div className="flex items-start justify-between gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-none border border-line bg-surface text-ink shadow-sm">
              <CategoryIcon name={category?.icon} size={22} />
            </span>
            <div className="flex items-center gap-1 rounded-none border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink">
              <Star size={12} className="fill-amber text-amber" />
              {rating.toFixed(1)}
            </div>
          </div>
          <div className="mt-5 flex items-end justify-between gap-3">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">From</div>
              <div className="mt-0.5 text-xl font-extrabold tracking-tight text-ink">
                {formatLKR(item.price)}
                <span className="ml-1 text-[11px] font-medium text-muted">/ day</span>
              </div>
            </div>
            <span className="bg-ink px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-canvas">
              {providers.length} providers
            </span>
          </div>
        </div>

        <div className="p-4">
          <span className="inline-flex items-center rounded-none border border-line bg-canvas px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
            {category?.name}
          </span>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="text-[15px] font-semibold leading-snug text-ink">{item.name}</h3>
            <ArrowUpRight
              size={17}
              className="mt-0.5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
            />
          </div>
          <p className="mt-1 line-clamp-1 text-[13px] text-muted">{item.tagline}</p>

          <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[11.5px] text-muted">
            <span className="flex items-center gap-1.5">
              {verifiedCount > 0 ? <BadgeCheck size={13} className="text-green" /> : <Users size={13} />}
              {verifiedCount > 0 ? `${verifiedCount} verified` : `${providers.length} providers`}
              {lastVerified ? <span className="text-muted/70">· checked {lastVerified}</span> : null}
            </span>
            <span className="font-medium text-ink opacity-0 transition-opacity group-hover:opacity-100">
              View details
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
