<script setup lang="ts">
import { computed } from 'vue'
import json from '@speed-highlight/core/languages/json.js'
import yaml from '@speed-highlight/core/languages/yaml.js'
import { tokenizeWith } from '@speed-highlight/core/tokenize'
import AppCopyButton from './AppCopyButton.vue'

const props = defineProps<{
  code: string
  language?: 'yaml' | 'json' | 'text'
  lineNumbers?: boolean
  wrap?: boolean
  copyable?: boolean
  copyLabel?: string
  copiedLabel?: string
}>()

// Keep token text out of HTML. Line breaks inside a multiline token retain its color.
const lines = computed(() => {
  const result: { text: string; kind?: string }[][] = [[]]
  function append(text: string, kind?: string) {
    if (!props.lineNumbers) {
      result[0].push({ text, kind })
      return
    }
    text.split(/\r\n|\r|\n/).forEach((part, index) => {
      if (index) result.push([])
      if (part) result[result.length - 1].push({ text: part, kind })
    })
  }
  if (props.language === 'json' || props.language === 'yaml') {
    tokenizeWith(props.code, props.language === 'yaml' ? yaml : json, append)
  } else {
    append(props.code)
  }
  return result
})
</script>

<template>
  <div class="sd-code-block" :class="{ wrap, numbered: lineNumbers }">
    <AppCopyButton
      v-if="copyable && copyLabel && copiedLabel"
      :value="code"
      :label="copyLabel"
      :copied-label="copiedLabel"
    />
    <pre><code><span v-for="(line, index) in lines" :key="index" class="sd-code-line"><span
      v-for="(token, i) in line" :key="i" :class="token.kind && 'sd-syn-' + token.kind"
    >{{ token.text }}</span></span></code></pre>
  </div>
</template>

<style scoped>
.sd-code-block {
  min-width: 0;
  overflow: auto;
  color: var(--sd-text);
  font:
    0.84rem/1.45 'JetBrains Mono',
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  tab-size: 2;
}
pre,
code {
  margin: 0;
  font: inherit;
}
pre {
  white-space: pre;
  counter-reset: line;
}
.wrap pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.numbered .sd-code-line {
  display: block;
  padding-inline-start: calc(4ch + 23px);
  text-indent: calc(-4ch - 23px);
}
.numbered .sd-code-line::before {
  display: inline-block;
  box-sizing: content-box;
  width: 4ch;
  margin-right: 12px;
  padding-right: 10px;
  border-right: 1px solid var(--sd-border);
  color: var(--sd-muted);
  text-align: right;
  text-indent: 0;
  user-select: none;
  counter-increment: line;
  content: counter(line);
}
.sd-code-block:has(> .app-copy-button) {
  display: flex;
  gap: 4px;
  overflow: visible;
}
.app-copy-button + pre {
  flex: 1;
  max-height: inherit;
  overflow: auto;
}
.app-copy-button {
  order: 1;
  align-self: flex-start;
  background: var(--sd-panel);
}
.sd-syn-cmnt {
  color: var(--sd-syntax-comment);
  font-style: italic;
}
.sd-syn-str {
  color: var(--sd-syntax-string);
}
.sd-syn-num,
.sd-syn-type,
.sd-syn-oper,
.sd-syn-bool {
  color: var(--sd-syntax-number);
}
.sd-syn-var {
  color: var(--sd-syntax-variable);
}
</style>
