<template>
  <main class="my-16">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h2 class="font-bold text-xl sm:text-2xl">Blog</h2>
      <a class="underline" href="/rss.xml">Subscribe via RSS</a>
    </div>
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
