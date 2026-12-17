import { useEffect, useRef } from 'react'

interface Props {
  title: string
  message: string
  confirmLabel: string
  cancelLabel: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ title, message, confirmLabel, cancelLabel, onConfirm, onCancel }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-message"
      onCancel={(event) => {
        event.preventDefault()
        onCancel()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-950/70"
    >
      <h2 id="confirm-title" className="text-xl font-bold">{title}</h2>
      <p id="confirm-message" className="mt-3 text-sm leading-6 text-slate-700">{message}</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          autoFocus
          type="button"
          onClick={onCancel}
          className="min-h-12 rounded-lg border border-slate-300 px-3 font-semibold focus-visible:outline-2 focus-visible:outline-red-700"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="min-h-12 rounded-lg bg-red-700 px-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-red-700"
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
