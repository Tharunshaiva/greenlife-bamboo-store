import { useStore } from '../store/StoreContext'
import { CheckCircle2 } from 'lucide-react'

export default function Toast() {
  const { toast, setDrawerOpen } = useStore()
  return (
    <div className="toast-region" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.id}>
          <CheckCircle2 size={18} aria-hidden />
          <span>{toast.message}</span>
          <button onClick={() => setDrawerOpen(true)}>View cart</button>
        </div>
      )}
    </div>
  )
}
