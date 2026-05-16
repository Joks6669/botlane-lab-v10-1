import { ADC_CHAMPIONS, SUPPORT_CHAMPIONS, comboId } from "@/lib/pool";

export default function PoolBuilder({
  poolAdc,
  setPoolAdc,
  poolSupport,
  setPoolSupport,
  priorities,
  setPriorities,
  savePool,
  loadPool,
}: any) {
  const combos = poolAdc.flatMap((adc: string) => poolSupport.map((support: string) => ({
    id: comboId(adc, support),
    adc,
    support,
    priority: priorities.includes(comboId(adc, support)),
  })));

  function toggle(list: string[], value: string, setter: (v: string[]) => void) {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  }

  function togglePriority(id: string) {
    setPriorities(priorities.includes(id) ? priorities.filter((x: string) => x !== id) : [...priorities, id]);
  }

  return (
    <section className="poolBuilder" id="pool">
      <div className="card">
        <p className="eyebrow">Pool Builder</p>
        <h2>ADC / APC</h2>
        <div className="chips">
          {ADC_CHAMPIONS.map((champ) => (
            <button key={champ} className={poolAdc.includes(champ) ? "chip active" : "chip"} onClick={() => toggle(poolAdc, champ, setPoolAdc)}>
              {champ}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <p className="eyebrow">Pool Builder</p>
        <h2>Supports</h2>
        <div className="chips">
          {SUPPORT_CHAMPIONS.map((champ) => (
            <button key={champ} className={poolSupport.includes(champ) ? "chip active" : "chip"} onClick={() => toggle(poolSupport, champ, setPoolSupport)}>
              {champ}
            </button>
          ))}
        </div>
      </div>

      <div className="card poolFull">
        <div className="poolHeader">
          <div>
            <p className="eyebrow">Combos générés</p>
            <h2>{combos.length} combos dans votre pool</h2>
          </div>
          <div className="actions">
            <button onClick={savePool}>Sauvegarder</button>
            <button onClick={loadPool}>Charger</button>
          </div>
        </div>

        <div className="comboGrid">
          {combos.map((combo: any) => (
            <button key={combo.id} className={combo.priority ? "comboChip priority" : "comboChip"} onClick={() => togglePriority(combo.id)}>
              <strong>{combo.adc} + {combo.support}</strong>
              <span>{combo.priority ? "Prioritaire" : "Cliquer pour prioriser"}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
