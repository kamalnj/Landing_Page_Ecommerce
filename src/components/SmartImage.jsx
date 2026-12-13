import { useState } from 'react'

export default function SmartImage({ className = '', eager, fit = 'object-cover', ...props }) {
  const [state, setState] = useState('loading')
  return (
    <div className={`overflow-hidden bg-beige ${state === 'loading' ? 'animate-pulse' : ''} ${className}`}>
      {state === 'error'
        ? <div role="img" aria-label={props.alt} className="grid h-full place-items-center font-serif text-cocoa">BeautyHouse</div>
        : <img {...props} loading={eager ? 'eager' : 'lazy'} decoding="async"
            onLoad={() => setState('done')} onError={() => setState('error')}
            className={`h-full w-full ${fit}`} />}
    </div>
  )
}
