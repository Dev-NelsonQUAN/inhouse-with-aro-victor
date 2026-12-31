export type Led2LeadModalSource =
  | 'led2lead_header'
  | 'led2lead_hero_primary'
  | 'led2lead_hero_secondary'
  | 'led2lead_footer_aspiring'
  | 'led2lead_footer_builders'
  | 'led2lead_footer_rsvp'

export const LED2LEAD_WHATSAPP_GROUP =
  'https://chat.whatsapp.com/Ew8jcCAJQlN97ycW1b0UHn'


export const CHESS_COLUMNS = [
  { className: 'h-30 md:h-40 lg:h-52.5', crown: 'pawn' },
  { className: 'h-40 md:h-53.75 lg:h-70', crown: 'rook' },
  { className: 'h-50 md:h-67.5 lg:h-87.5', crown: 'knight' },
  { className: 'h-61.25 md:h-81.25 lg:h-106.25', crown: 'bishop' },
  { className: 'h-72.5 md:h-95 lg:h-125', crown: 'king' },
  { className: 'h-61.25 md:h-81.25 lg:h-106.25', crown: 'bishop' },
  { className: 'h-50 md:h-67.5 lg:h-87.5', crown: 'knight' },
  { className: 'h-40 md:h-53.75 lg:h-70', crown: 'rook' },
  { className: 'h-30 md:h-40 lg:h-52.5', crown: 'pawn' },
] as const