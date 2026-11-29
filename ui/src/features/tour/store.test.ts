import { afterEach, describe, expect, it } from 'vitest'
import { useToastStore } from '@/stores/toasts'
import { beginTour, closeTour, openTour, useTourStore } from './store'
import type { TourContext } from './model'

const context: TourContext = {
  plateId: 3,
  failedWell: 'A06',
  binEstimatorId: 1,
  artifactEstimatorId: 2,
  quantBiasId: 3,
  genotypingId: 4,
  showcaseSampleId: 93,
}

afterEach(() => {
  closeTour()
  document.body.innerHTML = ''
  useToastStore.setState({ toasts: [] })
})

describe('openTour', () => {
  it('opens the start dialog, and the tour starts from it only', () => {
    beginTour(context)
    expect(useTourStore.getState().phase.kind).toBe('idle')
    openTour()
    expect(useTourStore.getState().phase.kind).toBe('intro')
    beginTour(context)
    expect(useTourStore.getState().phase).toMatchObject({ kind: 'running', index: 0 })
  })

  it('does not open over a dialog of the page, and says why', () => {
    const dialog = document.createElement('div')
    dialog.setAttribute('role', 'alertdialog')
    document.body.append(dialog)
    openTour()
    expect(useTourStore.getState().phase.kind).toBe('idle')
    expect(useToastStore.getState().toasts.map((t) => t.title)).toEqual(['Close the open dialog first'])
  })
})
