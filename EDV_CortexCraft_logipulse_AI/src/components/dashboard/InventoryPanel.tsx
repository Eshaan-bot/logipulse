import Badge from '../ui/Badge'
import ProgressBar from '../ui/ProgressBar'
import { mockInventory } from '../../services/mockData'

export default function InventoryPanel() {
  const criticalItems = mockInventory.filter((i) => i.status === 'critical')
  const warningItems = mockInventory.filter((i) => i.status === 'warning')
  const okItems = mockInventory.filter((i) => i.status === 'ok')
  const healthPct = (okItems.length / mockInventory.length) * 100

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Inventory Intelligence</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Stock monitoring & reorder engine</p>
        </div>
        {criticalItems.length > 0 && (
          <Badge variant="danger" dot>
            {criticalItems.length} Critical
          </Badge>
        )}
      </div>

      {/* Alert cards */}
      {criticalItems.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
          <p className="text-sm font-bold text-red-700 mb-2">⚠️ Immediate Reorder Required</p>
          <div className="space-y-1">
            {criticalItems.map((item) => (
              <p key={item.id} className="text-xs text-red-600 dark:text-red-400">
                • {item.name} — {item.stock} units remaining (need {item.reorderPoint})
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Summary metrics */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-center">
          <p className="text-2xl font-black text-red-700">{criticalItems.length}</p>
          <p className="text-xs text-red-600 font-semibold mt-1">Critical</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-3 text-center">
          <p className="text-2xl font-black text-yellow-700">{warningItems.length}</p>
          <p className="text-xs text-yellow-600 font-semibold mt-1">Warning</p>
        </div>
        <div className="bg-green-50 border border-green-100 rounded-xl p-3 text-center">
          <p className="text-2xl font-black text-green-700">{okItems.length}</p>
          <p className="text-xs text-green-600 font-semibold mt-1">Healthy</p>
        </div>
      </div>

      {/* Health meter */}
      <div className="mb-6">
        <ProgressBar
          value={healthPct}
          label="Inventory Health Score"
          color={healthPct > 70 ? 'green' : healthPct > 40 ? 'yellow' : 'red'}
          size="md"
        />
        <p className="text-xs text-gray-500 mt-2">
          {okItems.length} of {mockInventory.length} items above reorder threshold
        </p>
      </div>

      {/* Item list */}
      <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
        {mockInventory.map((item) => {
          const stockPct = (item.stock / item.maxCapacity) * 100
          const barColor = item.status === 'ok' ? 'green' : item.status === 'warning' ? 'yellow' : 'red'
          const badgeVariant = item.status === 'ok' ? 'success' : item.status === 'warning' ? 'warning' : 'danger'

          return (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{item.name}</p>
                  <Badge variant={badgeVariant} size="xs">{item.status.toUpperCase()}</Badge>
                </div>
                <ProgressBar value={stockPct} color={barColor} size="sm" showValue={false} />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {item.stock} / {item.maxCapacity} units · Reorder at {item.reorderPoint}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
