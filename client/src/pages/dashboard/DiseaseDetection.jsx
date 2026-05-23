import { ImageUp, ScanSearch, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import { farmService } from '../../services/farmService';

export default function DiseaseDetection() {
  const [preview, setPreview] = useState('https://images.unsplash.com/photo-1598511726623-d2e9996892f0?auto=format&fit=crop&w=1000&q=80');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState({ diseaseName: 'Early leaf blight', confidence: 87, severity: 62 });

  const onChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const upload = async () => {
    if (!file) {
      toast.error('Choose an image first');
      return;
    }
    const payload = new FormData();
    payload.append('image', file);
    try {
      const report = await farmService.uploadDisease(payload);
      setResult(report);
      toast.success('Disease report saved');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Disease Detection" title="AI plant disease detection" description="Upload crop imagery, preview field evidence, and review severity with treatment recommendations." />
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="card">
          <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-field-300 bg-field-50 p-8 text-center transition hover:border-field-500 dark:border-field-700 dark:bg-field-500/10">
            <ImageUp className="h-12 w-12 text-field-600" />
            <span className="mt-4 text-lg font-bold">Drag and drop crop image</span>
            <span className="mt-2 text-sm text-slate-500 dark:text-slate-400">PNG, JPG, or field camera capture</span>
            <input type="file" accept="image/*" className="hidden" onChange={onChange} />
          </label>
          <img src={preview} alt="Uploaded crop preview" className="mt-5 h-72 w-full rounded-3xl object-cover" />
        </section>
        <section className="space-y-5">
          <div className="card">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200"><ShieldAlert /></span>
              <div>
                <h2 className="text-xl font-bold">{result.diseaseName} detected</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Confidence {result.confidence}% • Crop leaf sample</p>
              </div>
            </div>
            <div className="mt-6"><ProgressBar value={result.severity} label="Severity indicator" /></div>
            <button className="btn-primary mt-6" type="button" onClick={upload}>Save detection report</button>
          </div>
          <div className="card">
            <div className="flex items-center gap-3">
              <ScanSearch className="text-field-600" />
              <h2 className="text-lg font-bold">Detection results</h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {['Affected area: 18%', 'Spread risk: Medium', 'Treatment window: 48h'].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold dark:bg-slate-950">{item}</div>
              ))}
            </div>
          </div>
          <div className="card">
            <h2 className="text-lg font-bold">Recommendation panel</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              <li>Apply copper-based fungicide in the next low-wind window.</li>
              <li>Remove heavily infected leaves from lower canopy.</li>
              <li>Reduce overhead irrigation and improve airflow between rows.</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
