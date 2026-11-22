import { BrainCircuit, Bug, Crosshair, FileQuestion, Lightbulb, PanelsTopLeft, Radar } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type FestivalEvent = {
  number: string
  title: string
  category: string
  tagline: string
  description: string
  icon: LucideIcon
}

export const events = [
  { number: '01', title: 'The Hawkins Files', category: 'Technical Quiz', tagline: 'Unlock the secrets of Hawkins Lab.', description: 'Put your technical knowledge to the test through challenging questions, logical puzzles, and rapid-fire rounds covering programming, AI, cybersecurity, and emerging technologies.', icon: FileQuestion },
  { number: '02', title: 'Project Eleven', category: 'AI Hackathon', tagline: 'Your intelligence is your superpower.', description: 'Transform bold ideas into intelligent solutions. Build AI-powered prototypes, solve real-world problems, and demonstrate the power of innovation.', icon: BrainCircuit },
  { number: '03', title: 'Battle of the Upside Down', category: 'BGMI Tournament', tagline: 'Only the strongest squad survives.', description: 'Enter the battleground where strategy, precision, teamwork, and survival determine the ultimate champion.', icon: Crosshair },
  { number: '04', title: 'The Next Dimension', category: 'Idea Pitching', tagline: 'Ideas that can change the world.', description: 'Pitch your boldest innovations, solve meaningful problems, and convince the judges that your vision deserves to become reality.', icon: Lightbulb },
  { number: '05', title: 'The Glitch', category: 'Debugging Competition', tagline: 'The code is broken. Fix reality.', description: 'Find hidden errors, repair corrupted programs, and prove your debugging skills against challenging programming problems.', icon: Bug },
  { number: '06', title: 'Design the Dimension', category: 'UI/UX Design', tagline: 'Redesign reality.', description: 'Blend creativity with problem-solving to design intuitive, engaging digital experiences that stand out beyond the ordinary.', icon: PanelsTopLeft },
  { number: '07', title: 'Find Will Byers', category: 'Technical Treasure Hunt', tagline: 'Follow the signals. Find the missing link.', description: 'Follow mysterious clues, decode hidden messages, solve technical puzzles, and work with your team to uncover the final secret.', icon: Radar },
] satisfies FestivalEvent[]
