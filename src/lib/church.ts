const CHURCH_NAME = '영천중앙교회'

export const churchInfo = {
  name: CHURCH_NAME,
  englishName: 'Yeongcheonjoongangchurch',
  denomination: '대한예수교장로회',
  description: `${CHURCH_NAME} 공식 홈페이지입니다.`,
  address: '경북 영천시 완산중앙8길 21',
  phone: '053-337-5692',
  fax: '053-337-5693',
  // 해마다 바뀌는 교회 표어. 홈 첫 화면에 쓴다. 원본: [현수막]2027교회표어.
  // phrases 는 좁은 화면에서도 구절 중간이 끊기지 않게 나눈 단위다.
  motto: {
    year: 2027,
    phrases: ['생명 있는 예배,', '돌봄 있는 구역'],
    verseLines: ['살리는 것은 영이니 육은 무익하니라', '내가 너희에게 이른 말은 영이요 생명이라'],
    reference: '요한복음 6:63',
  },
  blog: 'http://blog.naver.com/ycch6645',
  youtube: 'https://www.youtube.com/channel/UCzB3UsqsJhtFUvPEeOtTL6g',
  // 디모데앱 소개 페이지(PC·iOS·Android 공통, 새 탭)
  dimode: 'https://www.dimode.co.kr/Page/Index/35121',
  seniorPastor: {
    name: '김선찬',
    title: '담임목사',
  },
  offeringAccount: {
    bank: '농협',
    number: '723040-51-047200',
    holder: CHURCH_NAME,
  },
} as const

export const churchOfferingAccountDisplay = `${churchInfo.offeringAccount.bank} ${churchInfo.offeringAccount.number} ${churchInfo.offeringAccount.holder}`
