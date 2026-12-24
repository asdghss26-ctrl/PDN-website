import { FINISHES, type FinishId } from "../three/materials";

interface Props {
  value: FinishId;
  onChange: (id: FinishId) => void;
}

export function FinishPicker({ value, onChange }: Props) {
  const current = FINISHES.find((f) => f.id === value);
  return (
    <fieldset className="mt-5 wide:mt-8 short:mt-4">
      <legend className="sr-only">Finish of the back wall</legend>
      <div className="flex items-center gap-3">
        {FINISHES.map((f) => (
          <label key={f.id} className="relative block">
            <input
              type="radio"
              name="finish"
              value={f.id}
              checked={value === f.id}
              onChange={() => onChange(f.id)}
              className="peer sr-only"
            />
            <span
              className="block size-12 rounded-[3px] ring-2 ring-transparent ring-offset-4 ring-offset-night transition-shadow hover:ring-pale/50 peer-checked:ring-turn peer-focus-visible:outline-3 peer-focus-visible:outline-offset-8"
              style={{ background: f.swatch }}
            />
            <span className="sr-only">{f.name}</span>
          </label>
        ))}
      </div>
      <p className="mt-4 text-base font-medium">{current?.name}</p>
    </fieldset>
  );
}
