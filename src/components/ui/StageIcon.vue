<script setup lang="ts">
/** One consistent 24px line-icon per capability stage or trust promise. */
defineProps<{ name: string }>()
</script>

<template>
  <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'architecture'"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="8.5" y="14" width="7" height="7" rx="1.5" /><path d="M6.5 10v2h11v-2M12 12v2" /></template>
    <template v-else-if="name === 'design'"><path d="M4 20l4-1 10-10-3-3L5 16l-1 4Z" /><path d="M13.5 7.5l3 3" /></template>
    <template v-else-if="name === 'frontend'"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 8h18M9 13l-2 2 2 2M15 13l2 2-2 2" /></template>
    <template v-else-if="name === 'backend'"><rect x="4" y="3.5" width="16" height="7" rx="1.5" /><rect x="4" y="13.5" width="16" height="7" rx="1.5" /><path d="M8 7h.01M8 17h.01M12 7h4M12 17h4" /></template>
    <template v-else-if="name === 'data'"><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></template>
    <template v-else-if="name === 'agents'"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8Z" /><path d="M18.5 15l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8Z" /></template>
    <template v-else-if="name === 'vision'"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></template>
    <template v-else-if="name === 'security'"><path d="M12 3l7.5 3v5.5c0 4.4-3.1 8.2-7.5 9.5-4.4-1.3-7.5-5.1-7.5-9.5V6Z" /><path d="M9 12l2 2 4-4" /></template>
    <template v-else-if="name === 'devops'"><path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4 4 0 0 1-.5 7.97" /><path d="M12 12v8M9 15l3-3 3 3" /></template>
    <template v-else-if="name === 'price'"><path d="M3.5 12.5l8-8h8v8l-8 8Z" /><circle cx="15.5" cy="8.5" r="1.5" /></template>
    <template v-else-if="name === 'demo'"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M10 8.5v5l4.5-2.5Z" /><path d="M8 21h8" /></template>
    <template v-else-if="name === 'key'"><circle cx="8" cy="15" r="4" /><path d="M11 12l8.5-8.5M16.5 6.5l2 2M14.5 8.5l1.5 1.5" /></template>
    <template v-else-if="name === 'doc'"><path d="M6 3h8l4 4v14H6Z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></template>
    <template v-else-if="name === 'clock'"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></template>
    <template v-else-if="name === 'bell'"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></template>
    <template v-else-if="name === 'review'"><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M6 8.5v7M18 15.5V11a3 3 0 0 0-3-3h-4M13 6l-2 2 2 2" /></template>
    <template v-else-if="name === 'check'"><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></template>
    <template v-else-if="name === 'people'"><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5" /><circle cx="17" cy="9.5" r="2.3" /><path d="M16 14.2c2.2.2 3.9 1.9 4.5 4.3" /></template>
    <template v-else><circle cx="5.5" cy="6" r="2.5" /><circle cx="18.5" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8 6h8M7 8l3.5 7.8M17 8l-3.5 7.8" /></template>
  </svg>
</template>
