// app/led2lead/icon.tsx
import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default async function Icon() {
  const logoData = await fetch(
    new URL('../../public/Led2leadWhiteLogo.png', import.meta.url)
  ).then((res) => res.arrayBuffer())

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#251896',
          borderRadius: '6px',
          padding: '4px',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoData as unknown as string}
          alt="Led2Lead"
          width={24}
          height={24}
          style={{ objectFit: 'contain' }}
        />
      </div>
    ),
    { ...size }
  )
}