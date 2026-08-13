import { useEffect, useState, type CSSProperties, type ReactElement } from 'react'

export type MediaType = 'audio' | 'image' | 'video'

export interface MediaSize {
  aspectRatio?: string
  height?: number | string
  width?: number | string
}

export interface MediaPlaceholderProps {
  alt: string
  captionsHref?: string | undefined
  href?: string | undefined
  mediaType: MediaType
  size?: MediaSize
}

type MediaStatus = 'empty' | 'error' | 'loading' | 'ready'

function initialStatus(href: string | undefined): MediaStatus {
  return href ? 'loading' : 'empty'
}

export function MediaPlaceholder({
  alt,
  captionsHref,
  href,
  mediaType,
  size,
}: MediaPlaceholderProps) {
  const [status, setStatus] = useState<MediaStatus>(() => initialStatus(href))

  useEffect(() => setStatus(initialStatus(href)), [href])

  const style: CSSProperties = {
    aspectRatio: size?.aspectRatio,
    height: size?.height,
    width: size?.width,
  }
  const media = href ? renderMedia(href, alt, captionsHref, mediaType, status, setStatus) : null

  return (
    <figure className="media-placeholder" data-media-status={status} style={style}>
      {media}
      {status !== 'ready' && (
        <div className="media-placeholder-message" role={status === 'error' ? 'alert' : undefined}>
          <strong>Placeholder for asset here</strong>
          <span>{alt}</span>
          <small>
            {status === 'error'
              ? 'The content server asset is unavailable.'
              : `Add a content server ${mediaType} URL to display this asset.`}
          </small>
        </div>
      )}
      {status === 'ready' && <figcaption>{alt}</figcaption>}
    </figure>
  )
}

function renderMedia(
  href: string,
  alt: string,
  captionsHref: string | undefined,
  mediaType: MediaType,
  status: MediaStatus,
  setStatus: (status: MediaStatus) => void,
): ReactElement {
  const className = status === 'ready' ? 'validated-media ready' : 'validated-media'
  const failed = (): void => setStatus('error')
  const loaded = (): void => setStatus('ready')

  if (mediaType === 'video') {
    return (
      <video
        aria-label={alt}
        className={className}
        controls
        onError={failed}
        onLoadedMetadata={loaded}
        preload="metadata"
        src={href}
      >
        <track kind="captions" src={captionsHref} />
      </video>
    )
  }

  if (mediaType === 'audio') {
    return (
      <audio
        aria-label={alt}
        className={className}
        controls
        onError={failed}
        onLoadedMetadata={loaded}
        preload="metadata"
        src={href}
      >
        <track kind="captions" src={captionsHref} />
      </audio>
    )
  }

  return (
    <img
      alt={alt}
      className={className}
      loading="lazy"
      onError={failed}
      onLoad={loaded}
      src={href}
    />
  )
}
