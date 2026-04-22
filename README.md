# Reproduces

0. pnpm i
1. pnpm build
   (First build)
2. pnpm build
   (Second build, and show FULL TURBO, that's ok)
3. rm -r apps/nuxt/.output
   (Delete output in nuxt dir)
4. pnpm build
   (NOT OK!!!! cache miss, and then re-build)

