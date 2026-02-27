import { Artifact } from '../components/Artifact';
import { SpacingTokensDemo } from '../components/artifacts/SpacingTokensDemo';

export default function SpacingTokensContent() {
  return (
    <>
      <p>
        The same principle that governs border-radius applies to spacing. Arbitrary pixel values create a chaotic rhythm. The eye has to work harder to parse the relationships between elements.
      </p>
      <p>
        When we snap to a systematic grid — like an 8pt scale — the interface suddenly feels harmonious. The relationships become predictable. The math disappears, and only the structure remains.
      </p>

      <Artifact
        ariaLabel="Interactive demo showing arbitrary spacing values versus a systematic 8pt grid."
        caption="Toggle between arbitrary spacing and a systematic 8pt grid."
      >
        <SpacingTokensDemo />
      </Artifact>

      <p>
        An 8pt grid means every spacing value is a multiple of 8: 8, 16, 24, 32, 40. This constraint sounds limiting, but it's liberating. You stop asking "should this be 13px or 15px?" and start asking "should this be 16px or 24px?" The decisions become clearer because the options are fewer.
      </p>
      <p>
        The benefits compound across a team. When everyone works from the same spacing scale, components snap together predictably. A card's internal padding matches the gap between cards. Section spacing aligns with header margins. The system reinforces itself.
      </p>
      <p>
        Tailwind's default spacing scale is built on a 4pt base (which subsumes 8pt), and design tools like Figma let you constrain nudge values to your grid. The tooling exists. The hard part is the discipline to use it — to resist the urge to nudge something 3px because it "looks better" and instead question why the surrounding layout created that tension in the first place.
      </p>
    </>
  );
}
