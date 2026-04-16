<script setup lang="ts">
import { HelpCircle, MessageSquare, Tag } from 'lucide-vue-next'

const props = withDefaults(defineProps<{
  asSub?: boolean
}>(), {
  asSub: false,
})

const emit = defineEmits([`openAbout`, `openSupport`, `openReleaseNotes`])

const { asSub } = toRefs(props)

function openAboutDialog() {
  emit(`openAbout`)
}

function openSupportInfo() {
  emit(`openSupport`)
}

function openReleaseNotes() {
  emit(`openReleaseNotes`)
}
</script>

<template>
  <MenubarSub v-if="asSub">
    <MenubarSubTrigger>帮助</MenubarSubTrigger>
    <MenubarSubContent>
      <MenubarItem @click="openSupportInfo()">
        <MessageSquare class="mr-2 h-4 w-4" />
        支持
      </MenubarItem>
      <MenubarItem @click="openReleaseNotes()">
        <Tag class="mr-2 h-4 w-4" />
        版本说明
      </MenubarItem>
      <MenubarItem @click="openAboutDialog()">
        <HelpCircle class="mr-2 h-4 w-4" />
        关于
      </MenubarItem>
    </MenubarSubContent>
  </MenubarSub>

  <MenubarMenu v-else>
    <MenubarTrigger>帮助</MenubarTrigger>
    <MenubarContent align="start">
      <MenubarItem @click="openSupportInfo()">
        <MessageSquare class="mr-2 h-4 w-4" />
        支持
      </MenubarItem>
      <MenubarItem @click="openReleaseNotes()">
        <Tag class="mr-2 h-4 w-4" />
        版本说明
      </MenubarItem>
      <MenubarItem @click="openAboutDialog()">
        <HelpCircle class="mr-2 h-4 w-4" />
        关于
      </MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</template>
