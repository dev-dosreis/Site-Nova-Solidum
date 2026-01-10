import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  
  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1.0,
  
  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
  
  // Capture unhandled errors
  beforeSend(event, hint) {
    // Filtrar erros sensíveis antes de enviar
    if (event.exception) {
      const error = hint.originalException
      if (error instanceof Error && error.message.includes('password')) {
        return null // Não enviar erros relacionados a senhas
      }
    }
    return event
  },
})
