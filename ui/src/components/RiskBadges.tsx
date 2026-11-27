import type { CasePriority, CaseStatus, DecisionAction } from '../types';

export function getRiskBand(score: number): 'low' | 'medium' | 'high' {
  if (score < 0.35) return 'low';
  if (score < 0.65) return 'medium';
  return 'high';
}

export function getActionBand(action: DecisionAction): 'low' | 'medium' | 'high' {
  switch (action) {
    case 'approve':
      return 'low';
    case 're-capture':
    case 'live_agent_call':
    case 'human_review':
      return 'medium';
    case 'reject':
      return 'high';
    default:
      return 'medium';
  }
}

export function formatActionLabel(action: DecisionAction): string {
  switch (action) {
    case 'approve':
      return 'Approve';
    case 're-capture':
      return 'Re-Capture';
    case 'live_agent_call':
      return 'Live Agent Call';
    case 'human_review':
      return 'Human Review';
    case 'reject':
      return 'Reject';
    default:
      return action;
  }
}

export function formatProductLabel(product: string): string {
  switch (product) {
    case 'savings_account':
      return 'Savings Account';
    case 'loan':
      return 'Personal Loan';
    case 'wallet':
      return 'Digital Wallet';
    default:
      return product;
  }
}

export function getPriorityBand(priority: CasePriority): 'low' | 'medium' | 'high' {
  if (priority === 'critical' || priority === 'high') return 'high';
  if (priority === 'medium') return 'medium';
  return 'low';
}

export function getStatusBand(status: CaseStatus): 'low' | 'medium' | 'high' | 'neutral' {
  switch (status) {
    case 'approved':
    case 'resolved':
      return 'low';
    case 'open':
    case 're_capture':
    case 'pending_checker':
      return 'medium';
    case 'rejected':
      return 'high';
    default:
      return 'neutral';
  }
}

export function formatSlaRemaining(slaIso: string): { label: string; urgent: boolean } {
  const target = new Date(slaIso).getTime();
  if (Number.isNaN(target)) return { label: 'N/A', urgent: false };
  const diffMs = target - Date.now();
  if (diffMs <= 0) {
    const overdueMin = Math.max(1, Math.round(Math.abs(diffMs) / 60000));
    if (overdueMin >= 60) {
      return { label: `Overdue ${Math.round(overdueMin / 60)}h`, urgent: true };
    }
    return { label: `Overdue ${overdueMin}m`, urgent: true };
  }
  const totalMin = Math.round(diffMs / 60000);
  if (totalMin < 60) {
    return { label: `${totalMin}m left`, urgent: totalMin <= 30 };
  }
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  return { label: `${hrs}h ${mins}m left`, urgent: hrs < 2 };
}

export function priorityRank(priority: CasePriority): number {
  switch (priority) {
    case 'critical':
      return 0;
    case 'high':
      return 1;
    case 'medium':
      return 2;
    case 'low':
      return 3;
    default:
      return 4;
  }
}
