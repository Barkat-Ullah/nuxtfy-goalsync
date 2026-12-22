export default defineAppConfig({
  ui: {
    colors: {
      primary: 'brand',
      neutral: 'warm',
      error: 'accent',
      info: 'info',
      success: 'success'
    },
    button: {
      defaultVariants: {
        size: 'md'
      },
      slots: {
        base: 'rounded-lg font-medium transition-colors duration-150 cursor-pointer'
      },
      variants: {
        size: {
          md: {
            base: 'h-10 px-4 text-sm gap-2'
          },
          sm: {
            base: 'h-9 px-3 text-sm gap-1.5'
          },
          lg: {
            base: 'h-11 px-5 text-sm gap-2'
          }
        }
      }
    },
    input: {
      slots: {
        base: 'rounded-lg h-10 bg-surface border border-border text-ink placeholder:text-muted'
      }
    },
    card: {
      slots: {
        root: 'rounded-xl bg-surface ring-1 ring-border shadow-xs',
        header: 'p-4 sm:px-6 border-b border-border',
        body: 'p-4 sm:p-6',
        footer: 'p-4 sm:px-6 border-t border-border'
      }
    },
    modal: {
      slots: {
        content: 'rounded-2xl bg-surface ring-1 ring-border shadow-sm'
      }
    },
    slideover: {
      slots: {
        content: 'bg-surface ring-1 ring-border shadow-sm'
      }
    },
    drawer: {
      slots: {
        content: 'rounded-t-2xl bg-surface ring-1 ring-border'
      }
    }
  }
})
