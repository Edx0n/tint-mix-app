import { useAppDispatch, useAppSelector } from './store/hooks';
import { setBaseColor } from './store/colorSlice';
import { generateRamp } from './lib/colorUtils';
import { Swatch } from './components/Swatch';

function App() {
  const baseColor = useAppSelector(state => state.color.baseColor);
  const dispatch = useAppDispatch();
  const ramp = generateRamp(baseColor);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <header className="max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-black text-slate-900">Tint Mix</h1>
        <p className="text-slate-600">Generate professional color scales instantly.</p>
      </header>
      <main className="max-w-3xl mx-auto">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
          <label className="block text-sm font-medium mb-2">Base Hex Color</label>
          <input type="color" value={baseColor} onChange={(e) => dispatch(setBaseColor(e.target.value))} className="w-full h-12 cursor-pointer rounded" />
        </div>
        <div className="grid gap-3">
          {ramp.map(item => <Swatch key={item.level} {...item} />)}
        </div>
      </main>
    </div>
  );
}
export default App;