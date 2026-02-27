import { Artifact } from '../components/Artifact';
import { ConcentricRadiiDemo } from '../components/artifacts/ConcentricRadiiDemo';

export default function ConcentricRadiiContent() {
  return (
    <>
      <p>
        This attention to detail extends beyond motion into static geometry. Consider nested rounded rectangles — a button inside a card, or an image inside a container.
      </p>
      <p>
        If you use the exact same border-radius for both the inner and outer elements, the gap between them appears uneven at the corners. It looks wrong, even if the CSS values are "right." To make it look visually correct, the inner radius must be smaller than the outer radius by exactly the amount of padding between them.
      </p>

      <Artifact
        ariaLabel="Interactive demo showing the visual difference between matching and concentric border radii."
        caption="Adjust the outer radius and toggle between matching and concentric inner radii."
      >
        <ConcentricRadiiDemo />
      </Artifact>

      <p>
        The formula is simple: <code className="font-mono text-[14px] bg-[#F5F5F3] dark:bg-[#1A1A1A] px-1.5 py-0.5 rounded">inner = outer - padding</code>. When the outer radius is 24px and the padding is 12px, the inner radius should be 12px — not 24px.
      </p>
      <p>
        This is one of those details that most people will never consciously notice. But they'll feel it. The corner gap between a parent and child element either flows naturally or it doesn't. There is no in-between.
      </p>
      <p>
        Apple has used concentric radii consistently across their hardware and software for years. The iPhone's screen corners sit inside the device's outer corners with precisely calculated offsets. The same principle shows up in iOS icons, notification panels, and card layouts throughout the system.
      </p>
    </>
  );
}
