# Static prerender validation blocked local development

## What happened

The initial configuration used `ssr: false` in development while registering post and tag routes with server loaders. Prerender paths included only published content.

## Impact

The local dev server exited when no published posts or tags covered those routes. A successful production build did not establish that development worked.

## Why it happened

React Router also validates static prerender route exports during development. Draft-only routes with loaders failed that validation.

## Learning and required prevention

Enable server rendering in development; keep production static. Verify local startup and a draft page when changing route registration or prerender configuration, including with no published posts.
