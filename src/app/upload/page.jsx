'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, LayoutDashboard, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import DropZone from '@/components/upload/DropZone';
import ProcessingStatus from '@/components/upload/ProcessingStatus';
import { uploadCV, getStatus } from '@/lib/api';
import { useApp } from '@/context/AppContext';
import { LS_CV_KEY } from '@/utils/constants';
import { useEffect, useRef } from 'react';

export default function UploadPage() {
  const router = useRouter();
  const { setCvId } = useApp();

  const [state, setState] = useState('idle'); // idle | processing | complete
  const [file, setFile] = useState(null);
  const [cvId, setCvIdLocal] = useState(null);
  const [jobsFound, setJobsFound] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const intervalRef = useRef(null);

  async function handleUpload() {
    if (!file) return;
    setIsUploading(true);
    try {
      const data = await uploadCV(file);
      const id = data.cv_id;
      setCvIdLocal(id);
      setCvId(id);
      localStorage.setItem(LS_CV_KEY, id);
      setState('processing');
      startPolling(id);
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Failed to upload CV. Please try again.');
    } finally {
      setIsUploading(false);
    }
  }

  function startPolling(id) {
    intervalRef.current = setInterval(async () => {
      try {
        const data = await getStatus(id);
        setJobsFound(data.jobs_found || 0);
        if (data.status === 'complete') {
          clearInterval(intervalRef.current);
          setState('complete');
          toast.success('Analysis complete!');
        }
      } catch {
        // keep polling silently
      }
    }, 3000);
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <div className="flex items-center justify-center min-h-[calc(100vh-73px)] px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl"
        >
          {/* Card */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-500/15 border border-indigo-500/25 mb-4">
                <span className="text-2xl">📄</span>
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Upload Your CV</h1>
              <p className="text-sm text-muted">
                Our AI will analyze your profile and find matching jobs in seconds
              </p>
            </div>

            <AnimatePresence mode="wait">
              {/* STATE 1: idle */}
              {state === 'idle' && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-6"
                >
                  <DropZone
                    onFileSelect={setFile}
                    selectedFile={file}
                    onClear={() => setFile(null)}
                  />

                  <button
                    onClick={handleUpload}
                    disabled={!file || isUploading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-base transition-all shadow-lg shadow-indigo-500/25"
                  >
                    {isUploading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        Analyze My CV <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.div>
              )}

              {/* STATE 2: processing */}
              {state === 'processing' && (
                <motion.div
                  key="processing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ProcessingStatus cvId={cvId} jobsFound={jobsFound} />
                </motion.div>
              )}

              {/* STATE 3: complete */}
              {state === 'complete' && (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-6 py-4"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-emerald-400" />
                  </div>

                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">Analysis Complete!</h2>
                    <p className="text-slate-400">
                      Found{' '}
                      <span className="text-emerald-400 font-bold text-lg">{jobsFound}</span>{' '}
                      job matches for your profile
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 w-full">
                    <Link
                      href={`/dashboard/${cvId}`}
                      className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold transition-all shadow-lg shadow-indigo-500/25"
                    >
                      <LayoutDashboard className="w-5 h-5" />
                      View Dashboard
                    </Link>
                    <Link
                      href={`/recommendations/${cvId}`}
                      className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold transition-all"
                    >
                      <Star className="w-5 h-5 text-amber-400" />
                      View Top Matches
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
