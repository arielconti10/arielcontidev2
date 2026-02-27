import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Artifact } from '../components/Artifact';
import { TransitionWeightDemo } from '../components/artifacts/TransitionWeightDemo';
import { ConcentricRadiiDemo } from '../components/artifacts/ConcentricRadiiDemo';
import { SpringVsEaseDemo } from '../components/artifacts/SpringVsEaseDemo';
import { SpacingTokensDemo } from '../components/artifacts/SpacingTokensDemo';

export function WritingPost() {
  const fadeUp = {
    hidden: { opacity: 0, y: 8 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      }
    },
  };

  return (
    <div className="min-h-screen max-w-[640px] mx-auto px-6 py-24 md:py-32 flex flex-col gap-16">
      <motion.div 
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="flex flex-col gap-12"
      >
        {/* Header */}
        <header className="flex flex-col gap-8">
          <Link 
            to="/" 
            className="text-[#737373] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors duration-200 group flex items-center gap-1 w-fit outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#0A0A0A] rounded-sm"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-[2px]">←</span> Back
          </Link>
          
          <div className="flex flex-col gap-2">
            <h1 className="text-[20px] font-semibold optical-align">The weight of a transition</h1>
            <p className="text-[#737373] dark:text-[#888888]">How 50ms changes how a button feels.</p>
            <p className="font-mono text-[13px] text-[#737373] dark:text-[#888888] tabular-nums mt-1">Feb 2026</p>
          </div>
        </header>

        {/* Content */}
        <article className="flex flex-col gap-6 text-[#171717] dark:text-[#EDEDED]">
          <p>
            We often talk about animation in terms of curves—the math that dictates how an object accelerates and decelerates. But before we even get to the curve, we have to decide on the duration. The weight of the interaction.
          </p>
          <p>
            A button hover state is the most common interaction on the web. It's a micro-commitment. When a user hovers, they are asking a question: "Is this interactive?" The speed at which the button answers changes how the entire interface feels.
          </p>

          <Artifact 
            ariaLabel="Interactive demo showing three buttons with different hover transition durations: 100ms, 200ms, and 350ms."
            caption="Hover each button to feel the timing difference."
          >
            <TransitionWeightDemo />
          </Artifact>

          <p>
            At 100ms, the button feels eager, almost anxious. It snaps to attention. This is useful for high-density, utility-driven interfaces where speed is the primary goal.
          </p>
          <p>
            At 350ms, the button feels sluggish. It's wading through molasses. The user has already processed the interaction before the animation finishes. It feels heavy.
          </p>
          <p>
            At 200ms, we find a sweet spot for most general-purpose interfaces. It's fast enough to feel responsive, but slow enough to register as a deliberate, smooth change. It feels considered.
          </p>

          <Artifact 
            ariaLabel="Interactive demo showing a spring animation versus a standard CSS ease-in-out animation."
            caption="Click anywhere on the track to see how the dots move."
          >
            <SpringVsEaseDemo />
          </Artifact>

          <p>
            When we move beyond simple color shifts to actual movement, the duration becomes even more critical. A linear ease-in-out feels mechanical. It starts, it moves, it stops.
          </p>
          <p>
            A spring, however, has mass. It has momentum. By tuning the stiffness and damping, we aren't just changing how fast it moves; we're changing what the object is made of. Is it a heavy steel ball or a light plastic bead? The physics dictate the feeling.
          </p>

          <Artifact 
            ariaLabel="Interactive demo showing the visual difference between matching and concentric border radii."
            caption="Adjust the outer radius and toggle between matching and concentric inner radii."
          >
            <ConcentricRadiiDemo />
          </Artifact>

          <p>
            This attention to detail extends beyond motion into static geometry. Consider nested rounded rectangles—a button inside a card, or an image inside a container.
          </p>
          <p>
            If you use the exact same border-radius for both the inner and outer elements, the gap between them appears uneven at the corners. It looks wrong, even if the CSS values are "right." To make it look visually correct, the inner radius must be smaller than the outer radius by exactly the amount of padding between them.
          </p>

          <Artifact 
            ariaLabel="Interactive demo showing arbitrary spacing values versus a systematic 8pt grid."
            caption="Toggle between arbitrary spacing and a systematic 8pt grid."
          >
            <SpacingTokensDemo />
          </Artifact>

          <p>
            The same principle applies to spacing. Arbitrary pixel values create a chaotic rhythm. The eye has to work harder to parse the relationships between elements.
          </p>
          <p>
            When we snap to a systematic grid—like an 8pt scale—the interface suddenly feels harmonious. The relationships become predictable. The math disappears, and only the structure remains.
          </p>
          
          <p className="mt-4">
            Craft is the accumulation of these tiny, almost imperceptible decisions. It's the 50ms difference in a hover state, the 4px adjustment to a border-radius, the strict adherence to a spacing scale. Individually, they are invisible. Together, they are the difference between an interface that works and an interface that feels right.
          </p>
        </article>

        {/* Navigation */}
        <nav className="pt-12 mt-8 border-t border-[#E5E5E5] dark:border-[#262626]">
          <Link 
            to="#" 
            className="group flex flex-col gap-1 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#0A0A0A] rounded-sm p-2 -ml-2"
          >
            <div className="flex items-center justify-between text-[#737373] dark:text-[#888888] text-[13px]">
              <span>Next</span>
              <span className="transition-transform duration-200 group-hover:translate-x-[2px]">→</span>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-[#171717] dark:text-[#EDEDED] group-hover:text-[#0A0A0A] dark:group-hover:text-white transition-colors duration-200">Concentric radii</span>
              <span className="text-[#737373] dark:text-[#888888] text-[14px]">Why nested border-radius values should never match.</span>
            </div>
          </Link>
        </nav>
      </motion.div>
    </div>
  );
}
