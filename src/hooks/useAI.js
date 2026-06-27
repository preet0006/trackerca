import { useState, useCallback } from 'react'

/**
 * Generic AI hook — wraps any async AI function with loading/error state.
 * Usage:
 *   const { response, loading, error, ask } = useAI(aiFunction)
 *   await ask({ ...params })
 */
export function useAI(aiFn, initialMsg = '') {
  const [response, setResponse] = useState(initialMsg)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)

  const ask = useCallback(async (params) => {
    setLoading(true)
    setError(null)
    try {
      const result = await aiFn(params)
      setResponse(result)
      return result
    } catch (err) {
      const msg = err.message || 'Could not connect to AI. Try again!'
      setError(msg)
      setResponse('⚠️ ' + msg)
    } finally {
      setLoading(false)
    }
  }, [aiFn])

  return { response, loading, error, ask, setResponse }
}
