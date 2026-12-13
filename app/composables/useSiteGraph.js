import { buildGraph, serializeGraph } from '~/utils/structuredData.js'

export function useSiteGraph(page) {
  useHead({
    script: [{
      key: 'cap-escapade-graph', type: 'application/ld+json',
      innerHTML: serializeGraph(buildGraph(page))
    }]
  })
}
