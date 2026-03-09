import { BioSection } from '@/app/components/BioSection'
import { ProjectGrid } from '@/app/components/ProjectGrid'
import { bioData, projects } from '@/app/data/portfolio'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-50">
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
        <BioSection data={bioData} />
        <ProjectGrid projects={projects} />
      </div>
    </main>
  )
}
