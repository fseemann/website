<template>
  <main class="my-16">
    <h2 class="font-bold text-xl sm:text-2xl">Blog</h2>
    <ol class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-16">
        <li v-for="blogEntry in blogEntries" :key="blogEntry.title">
          <card-blog-entry :blog-entry="blogEntry" />
        </li>
    </ol>
  </main>
</template>

<script setup>
const { data: blogEntries } = await useAsyncData('blog-posts', () =>
  queryCollection('blog')
    .select('title', 'description', 'writtenAt', 'thumbnail', 'thumbnailAlt', 'path')
    .order('writtenAt', 'DESC')
    .all()
)
</script>
