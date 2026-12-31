import { ImageResponse } from 'next/og'

export const alt = 'Led2Lead — Leadership Community'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #1b116e 0%, #251896 60%, #120c4a 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '18px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ flex: 1, backgroundColor: '#c81e3a' }} />
          <div style={{ flex: 1, backgroundColor: '#22d3ee' }} />
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            padding: '8px 18px',
            borderRadius: '999px',
            backgroundColor: 'rgba(34, 211, 238, 0.16)',
            border: '1px solid rgba(34, 211, 238, 0.5)',
            color: '#67e8f9',
            fontSize: '22px',
            fontWeight: 600,
          }}
        >
          IN HOUSE WITH ARO VICTOR
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '84px', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Led2Lead
          </div>
          <div style={{ fontSize: '34px', color: 'rgba(255,255,255,0.88)', maxWidth: '940px' }}>
            Practical leadership conversations, weekly calls, and community accountability.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '24px',
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          <span>led2lead.inhousewitharovictor.com</span>
          <span style={{ color: '#22d3ee', fontWeight: 600 }}>Join on WhatsApp</span>
        </div>
      </div>
    ),
    { ...size }
  )
}