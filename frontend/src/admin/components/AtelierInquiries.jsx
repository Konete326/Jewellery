import React, { useState } from 'react'
import { Calendar, Mail, Trash2, Reply, Phone } from 'lucide-react'
import { updateInquiryStatus, deleteInquiry } from '@/api/inquiryApi'
import { createWhatsAppInquiryUrl, formatPhoneDisplay } from '@/utils/phone'
import { ConfirmDeleteModal } from './ConfirmDeleteModal'
import { ReplyInquiryModal } from './ReplyInquiryModal'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export function AtelierInquiries({ inquiries = [], loading = false, onRefresh = () => {} }) {
  const [replyingInquiry, setReplyingInquiry] = useState(null)
  const [deletingInquiry, setDeletingInquiry] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const formatDate = (dateStr) => {
    if (!dateStr) return '-'
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateInquiryStatus(id, newStatus)
      toast.success(`Inquiry status updated to ${newStatus}`)
      onRefresh()
    } catch (err) {
      toast.error(err.message || 'Failed to update status')
    }
  }

  const handleDelete = async () => {
    if (!deletingInquiry?._id) return
    setDeleteLoading(true)
    try {
      await deleteInquiry(deletingInquiry._id)
      toast.success('Inquiry removed from registry')
      setDeletingInquiry(null)
      onRefresh()
    } catch (err) {
      toast.error(err.message || 'Failed to delete inquiry')
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center justify-between pb-3.5 border-b border-border">
        <div>
          <h3 className="font-semibold text-foreground text-base tracking-tight font-serif">Bespoke Commissions</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Custom jewelry inquiries and appointments</p>
        </div>
        <span className="text-xs font-mono text-muted-foreground tabular-nums">
          {inquiries.length} {inquiries.length === 1 ? 'Request' : 'Requests'}
        </span>
      </div>

      {loading ? (
        <div className="py-10 text-center text-xs text-muted-foreground">Loading inquiries...</div>
      ) : inquiries.length === 0 ? (
        <div className="py-10 flex flex-col items-center justify-center text-center px-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
            AU · 916.6 · Bespoke
          </span>
          <h4 className="text-sm font-medium text-foreground">No bespoke inquiries</h4>
          <p className="text-xs text-muted-foreground mt-1 max-w-sm">
            Custom commission requests and appointments will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-2 divide-y divide-border/60">
          {inquiries.map((inq) => {
            const isApt = inq.requestType === 'Appointment' || Boolean(inq.appointmentDate);
            return (
              <div
                key={inq._id || inq.email}
                className="py-3 px-2 -mx-2 rounded-md hover:bg-muted/30 transition-none flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-sm text-foreground">{inq.customerName}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Mail className="size-3" /> {inq.email}
                    </span>
                    {inq.phone && (
                      <a
                        href={createWhatsAppInquiryUrl(
                          inq.phone,
                          inq.customerName,
                          inq.pieceTitle || inq.subject || inq.jewelryType,
                          inq.status
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono px-1.5 py-0.5 rounded bg-muted/40 text-foreground border border-border/80 hover:bg-muted transition-none"
                        title="Open WhatsApp Consultation"
                      >
                        <Phone className="size-3 text-muted-foreground" />
                        <span>{formatPhoneDisplay(inq.phone)}</span>
                      </a>
                    )}
                    {isApt && (
                      <span className="text-[10px] uppercase font-mono tracking-wider px-1.5 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300">
                        Appointment
                      </span>
                    )}
                  </div>

                  {isApt && inq.appointmentDate && (
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-800 dark:text-amber-300 tabular-nums">
                      <span>{inq.appointmentDate}</span>
                      {inq.appointmentSlot && <span>· {inq.appointmentSlot}</span>}
                      {inq.consultationMode && <span>· {inq.consultationMode}</span>}
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground">
                    {inq.pieceTitle ? `Piece: ${inq.pieceTitle}` : inq.jewelryType} {inq.preferredMetal ? `· ${inq.preferredMetal}` : ''}
                  </p>

                  <div className="flex items-center gap-2.5 text-xs text-muted-foreground pt-0.5 tabular-nums">
                    <span className="font-medium text-foreground">{inq.estimatedBudget || 'Consultation'}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3" /> {formatDate(inq.createdAt)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setReplyingInquiry(inq)}
                    className="h-8 px-2.5 text-xs gap-1 cursor-pointer"
                  >
                    <Reply className="size-3 text-muted-foreground" />
                    <span>Reply</span>
                  </Button>
                  <select
                    value={inq.status || 'Pending'}
                    onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                    className="h-8 text-xs px-2.5 rounded-md border border-input bg-background text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Replied">Replied</option>
                    <option value="Rescheduled">Rescheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="Closed">Closed</option>
                  </select>
                  <button
                    onClick={() => setDeletingInquiry(inq)}
                    className="p-1.5 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 rounded-md transition-none cursor-pointer"
                    title="Delete inquiry"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ReplyInquiryModal
        isOpen={Boolean(replyingInquiry)}
        onClose={() => setReplyingInquiry(null)}
        inquiry={replyingInquiry}
        onReplied={onRefresh}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(deletingInquiry)}
        onClose={() => setDeletingInquiry(null)}
        onConfirm={handleDelete}
        title={deletingInquiry ? `${deletingInquiry.customerName} (${deletingInquiry.jewelryType})` : ''}
        itemType="commission request"
        loading={deleteLoading}
      />
    </div>
  )
}
