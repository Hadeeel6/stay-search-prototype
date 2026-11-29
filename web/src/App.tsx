// Smoke-test page for the design stack. It exists to prove every library
// builds and renders together; replace it when real screens move here.
import { scaleBand, scaleLinear } from '@visx/scale'
import { Bar } from '@visx/shape'
import { BedDouble } from 'lucide-react'
import { motion } from 'motion/react'
import { Bar as RBar, BarChart, ResponsiveContainer, XAxis } from 'recharts'

import { Button } from '@/components/ui/button'

const sample = [
  { area: 'Galata', stays: 12 },
  { area: 'Karaköy', stays: 9 },
  { area: 'Pera', stays: 7 },
  { area: 'Şişli', stays: 5 },
]

function VisxBars({ width = 240, height = 96 }) {
  const x = scaleBand({ domain: sample.map((d) => d.area), range: [0, width], padding: 0.3 })
  const y = scaleLinear({ domain: [0, 12], range: [height, 0] })
  return (
    <svg width={width} height={height} role="img" aria-label="Sample stays per area (visx)">
      {sample.map((d) => (
        <Bar
          key={d.area}
          x={x(d.area)}
          y={y(d.stays)}
          width={x.bandwidth()}
          height={height - y(d.stays)}
          className="fill-chart-2"
        />
      ))}
    </svg>
  )
}

export default function App() {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col gap-6 p-8">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-2xl font-semibold"
      >
        <BedDouble aria-hidden /> Design stack check
      </motion.h1>
      <p className="text-muted-foreground">
        shadcn/ui (Base UI), Tailwind v4, Motion, Recharts, visx and Lucide are
        installed. Sample data only.
      </p>
      <Button className="self-start">shadcn button</Button>
      <div className="h-32 w-full">
        <ResponsiveContainer>
          <BarChart data={sample}>
            <XAxis dataKey="area" />
            <RBar dataKey="stays" fill="var(--chart-1)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <VisxBars />
    </main>
  )
}
