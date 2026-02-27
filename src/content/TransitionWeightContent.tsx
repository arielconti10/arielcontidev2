import { Artifact } from '../components/Artifact';
import { TransitionWeightDemo } from '../components/artifacts/TransitionWeightDemo';
import { SpringVsEaseDemo } from '../components/artifacts/SpringVsEaseDemo';

export default function TransitionWeightContent() {
  return (
    <>
      <p>
        We often talk about animation in terms of curves — the math that dictates how an object accelerates and decelerates. But before we even get to the curve, we have to decide on the duration. The weight of the interaction.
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

      <p className="mt-4">
        Craft is the accumulation of these tiny, almost imperceptible decisions. It's the 50ms difference in a hover state, the 4px adjustment to a border-radius, the strict adherence to a spacing scale. Individually, they are invisible. Together, they are the difference between an interface that works and an interface that feels right.
      </p>
    </>
  );
}
