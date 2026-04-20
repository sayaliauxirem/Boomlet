import React, { useState, useEffect } from 'react';
import { getDeliveryJobs } from '@/services/api';
import { showToast } from '@/components/features/Toast';
import { MapPin, IndianRupee, Zap, Navigation, Clock } from 'lucide-react';
import type { DeliveryJob } from '@/types';

export default function JobPool() {
  const [jobs, setJobs] = useState<DeliveryJob[]>([]);
  const [accepting, setAccepting] = useState<string | null>(null);

  useEffect(() => { getDeliveryJobs().then(j => setJobs(j.filter(x => x.status === 'open'))); }, []);

  const acceptJob = async (job: DeliveryJob) => {
    setAccepting(job.id);
    await new Promise(r => setTimeout(r, 800));
    setJobs(p => p.filter(j => j.id !== job.id));
    showToast(`Job accepted! Head to ${job.pickupAddress}`, 'success');
    setAccepting(null);
  };

  return (
    <div className="space-y-5 animate-slide-in-up">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 bg-green rounded-full animate-pulse" />
        <h2 className="font-heading font-700 text-obsidian text-xl">Job Pool</h2>
        <span className="bg-yellow-500 text-obsidian text-xs font-heading font-700 px-2 py-0.5"
          style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)' }}>
          {jobs.length} OPEN
        </span>
      </div>

      {jobs.length === 0 ? (
        <div className="dashboard-card text-center py-16">
          <Zap size={36} className="mx-auto text-grey-light mb-3" />
          <p className="font-heading font-600 text-obsidian text-sm">No open jobs right now</p>
          <p className="text-grey-dark text-xs font-body">Check back soon — new jobs appear every few minutes.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map(job => (
            <div key={job.id} className="dashboard-card border-l-4 border-yellow-500 relative overflow-hidden">
              {/* Flash alert indicator */}
              <div className="absolute top-3 right-3 flex items-center gap-1 bg-yellow-500/10 text-yellow-500 text-xs px-2 py-0.5 font-heading font-600">
                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse" /> NEW
              </div>

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-green flex items-center justify-center shrink-0 mt-0.5"
                      style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                      <MapPin size={12} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-grey-dark font-body">Pickup</p>
                      <p className="font-heading font-600 text-obsidian text-sm">{job.pickupAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-yellow-500 flex items-center justify-center shrink-0 mt-0.5"
                      style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                      <Navigation size={12} className="text-obsidian" />
                    </div>
                    <div>
                      <p className="text-xs text-grey-dark font-body">Drop</p>
                      <p className="font-heading font-600 text-obsidian text-sm">{job.dropAddress}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1.5 text-sm">
                    <Clock size={13} className="text-grey-dark" />
                    <span className="font-body text-grey-dark text-xs">{job.distance}</span>
                  </div>
                  <div className="flex items-center gap-1 font-price font-600 text-obsidian text-base">
                    <IndianRupee size={14} /> {job.earnings}
                  </div>
                </div>

                <button onClick={() => acceptJob(job)} disabled={accepting === job.id}
                  className="btn-primary text-sm w-full justify-center disabled:opacity-60">
                  {accepting === job.id ? 'Accepting...' : 'Accept Job'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
