export function getScoreColor(score) {
  if (score >= 80) return 'text-emerald-400';
  if (score >= 60) return 'text-amber-400';
  return 'text-red-400';
}

export function getScoreBg(score) {
  if (score >= 80) return 'bg-emerald-400/10 border-emerald-400/30';
  if (score >= 60) return 'bg-amber-400/10 border-amber-400/30';
  return 'bg-red-400/10 border-red-400/30';
}

export function getScoreRingColor(score) {
  if (score >= 80) return '#10B981';
  if (score >= 60) return '#F59E0B';
  return '#EF4444';
}

export function getScoreLabel(score) {
  if (score >= 80) return 'Perfect Match';
  if (score >= 60) return 'Good Match';
  return 'Low Match';
}

export function formatTimestamp(date) {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function shortId(id) {
  if (!id) return '';
  return id.substring(0, 8) + '...';
}
