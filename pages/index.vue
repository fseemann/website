<template>
  <main>
    <div class="my-16">
      <ol class="mt-4 grid sm:grid-cols-2 gap-16">
        <li v-if="blogEntry">
          <h2 class="font-bold text-xl sm:text-2xl">Latest blog post</h2>
          <card-blog-entry class="mt-4" :blog-entry="blogEntry" />
        </li>
        <li>
          <h2 class="font-bold text-xl sm:text-2xl">About me</h2>
          <div class="mt-4 sm:flex sm:space-x-4">
            <img class="mb-4 sm:mb-0 rounded max-w-16 max-h-32 object-cover" width="196" height="144" src="/img/felix-seemann.webp" alt="Self-portrait" />
            <p class="flex-1">I’m a senior software developer with a focus on software architecture and domain-driven design.</p>
          </div>
          <p class="mt-4">I work across languages and choose the tools that fit the problem. Right now I gravitate toward lightweight ecosystems like TypeScript and Go.</p>
          <p class="mt-4">I write about structuring software so it’s easier to change and operate as it grows.</p>
        </li>
      </ol>
    </div>
    <div class="mt-16">
      <h2 class="font-bold text-xl sm:text-2xl">Get in touch</h2>
      <p class="mt-4">
        <a
          class="inline-flex underline"
          href="mailto:fseemann@mail.de"
          aria-label="Link to mail"
        >
          <svg-envelope class="w-4" />
          <span class="ml-1">fseemann@mail.de</span>
        </a>
      </p>
      <p class="mt-4">
        <a class="inline-flex underline" href="https://twitter.com/felix_seemann" aria-label="Link to twitter" target="_blank">
          <svg-twitter class="w-4" />
          <span class="ml-1">felix_seemann</span>
        </a>
      </p>
      <p class="mt-4">
        <a class="underline" href="https://github.com/fseemann">GitHub</a>
      </p>
      <p class="mt-4">I am based in Germany but feel free to contact me regardless of your country.</p>
    </div>
  </main>
</template>

<script setup>
const { data: blogEntry } = await useAsyncData('latest-blog-post', () =>
  queryCollection('blog').order('writtenAt', 'DESC').first()
)
</script>